from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload

from app.database import get_db
from app.deps import get_current_user
from app.models.cart import CartItem
from app.models.coupon import Coupon
from app.models.product import Product
from app.models.user import User
from app.routers.products import serialize_product
from app.schemas.cart import (
    CartAddRequest,
    CartItemOut,
    CartSummaryOut,
    CartUpdateRequest,
    CouponValidateRequest,
    CouponValidateResponse,
)

router = APIRouter(prefix="/api/cart", tags=["Shopping Cart"])


def build_cart_summary(db: Session, user_id: int) -> CartSummaryOut:
    items = (
        db.query(CartItem)
        .options(joinedload(CartItem.product).joinedload(Product.category))
        .filter(CartItem.user_id == user_id)
        .all()
    )
    serialized = [
        CartItemOut(
            id=item.id,
            product_id=item.product_id,
            quantity=item.quantity,
            product=serialize_product(item.product),
        )
        for item in items
        if item.product is not None
    ]
    subtotal = round(sum(float(i.product.price) * i.quantity for i in serialized), 2)
    gst_amount = round(subtotal * 0.03, 2)  # 3% GST on jewellery in India
    shipping_amount = 0.0 if subtotal == 0 or subtotal >= 10000 else 250.0
    total_amount = round(subtotal + gst_amount + shipping_amount, 2)
    item_count = sum(i.quantity for i in serialized)
    return CartSummaryOut(
        items=serialized,
        subtotal=subtotal,
        gst_amount=gst_amount,
        shipping_amount=shipping_amount,
        total_amount=total_amount,
        item_count=item_count,
    )


@router.get("", response_model=CartSummaryOut)
def get_cart(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return build_cart_summary(db, current_user.id)


@router.post("/items", response_model=CartSummaryOut, status_code=status.HTTP_201_CREATED)
def add_to_cart(
    payload: CartAddRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    product = db.query(Product).filter(Product.id == payload.product_id).first()
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    if product.stock < payload.quantity:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Insufficient stock available")

    item = (
        db.query(CartItem)
        .filter(CartItem.user_id == current_user.id, CartItem.product_id == payload.product_id)
        .first()
    )
    if item:
        item.quantity = min(item.quantity + payload.quantity, max(product.stock, 1))
    else:
        item = CartItem(user_id=current_user.id, product_id=payload.product_id, quantity=payload.quantity)
        db.add(item)
    db.commit()
    return build_cart_summary(db, current_user.id)


@router.put("/items/{product_id}", response_model=CartSummaryOut)
def update_cart_item(
    product_id: int,
    payload: CartUpdateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    item = (
        db.query(CartItem)
        .filter(CartItem.user_id == current_user.id, CartItem.product_id == product_id)
        .first()
    )
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Cart item not found")
    item.quantity = payload.quantity
    db.commit()
    return build_cart_summary(db, current_user.id)


@router.delete("/items/{product_id}", response_model=CartSummaryOut)
def remove_from_cart(
    product_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    item = (
        db.query(CartItem)
        .filter(CartItem.user_id == current_user.id, CartItem.product_id == product_id)
        .first()
    )
    if item:
        db.delete(item)
        db.commit()
    return build_cart_summary(db, current_user.id)


@router.delete("", response_model=CartSummaryOut)
def clear_cart(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    db.query(CartItem).filter(CartItem.user_id == current_user.id).delete()
    db.commit()
    return build_cart_summary(db, current_user.id)


@router.post("/coupon", response_model=CouponValidateResponse)
def validate_coupon(payload: CouponValidateRequest, db: Session = Depends(get_db)):
    code = payload.code.strip().upper()
    coupon = db.query(Coupon).filter(Coupon.code == code, Coupon.is_active.is_(True)).first()
    if not coupon:
        return CouponValidateResponse(
            valid=False, code=code, discount_amount=0.0, message="Invalid or expired coupon code"
        )
    if payload.subtotal < float(coupon.min_order_amount):
        return CouponValidateResponse(
            valid=False,
            code=code,
            discount_amount=0.0,
            message=f"Minimum order of ₹{float(coupon.min_order_amount):,.0f} required for {code}",
        )
    discount = (
        round(payload.subtotal * (float(coupon.discount_percent) / 100.0), 2)
        if float(coupon.discount_percent) > 0
        else float(coupon.flat_discount)
    )
    return CouponValidateResponse(
        valid=True,
        code=code,
        discount_amount=discount,
        message=f"Coupon {code} applied! You save ₹{discount:,.0f}",
    )
