import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload

from app.database import get_db
from app.deps import get_current_user
from app.models.cart import CartItem
from app.models.coupon import Coupon
from app.models.order import Order, OrderItem
from app.models.product import Product
from app.models.user import User
from app.schemas.order import CheckoutRequest, CheckoutResponse, OrderOut, RazorpayVerifyRequest
from app.services.razorpay_service import create_razorpay_order, verify_razorpay_signature

router = APIRouter(prefix="/api/orders", tags=["Orders"])


@router.post("/checkout", response_model=CheckoutResponse, status_code=status.HTTP_201_CREATED)
def checkout(
    payload: CheckoutRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    cart_items = (
        db.query(CartItem)
        .options(joinedload(CartItem.product))
        .filter(CartItem.user_id == current_user.id)
        .all()
    )
    if not cart_items:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Your cart is empty")

    subtotal = round(sum(float(ci.product.price) * ci.quantity for ci in cart_items), 2)
    discount_amount = 0.0
    applied_code = None

    if payload.coupon_code:
        code = payload.coupon_code.strip().upper()
        coupon = db.query(Coupon).filter(Coupon.code == code, Coupon.is_active.is_(True)).first()
        if coupon and subtotal >= float(coupon.min_order_amount):
            applied_code = code
            discount_amount = (
                round(subtotal * (float(coupon.discount_percent) / 100.0), 2)
                if float(coupon.discount_percent) > 0
                else float(coupon.flat_discount)
            )

    taxable = max(subtotal - discount_amount, 0.0)
    gst_amount = round(taxable * 0.03, 2)
    shipping_amount = 0.0 if subtotal >= 10000 else 250.0
    total_amount = round(taxable + gst_amount + shipping_amount, 2)

    order_number = f"JK-{uuid.uuid4().hex[:8].upper()}"

    rp_info = {"razorpay_order_id": None, "razorpay_key_id": None, "amount_paise": 0, "demo_mode": False}
    if payload.payment_method == "razorpay":
        rp_info = create_razorpay_order(total_amount, order_number)

    order = Order(
        order_number=order_number,
        user_id=current_user.id,
        full_name=payload.full_name.strip(),
        email=payload.email.strip(),
        phone=payload.phone.strip(),
        address_line=payload.address_line.strip(),
        city=payload.city.strip(),
        state=payload.state.strip(),
        pincode=payload.pincode.strip(),
        payment_method=payload.payment_method,
        payment_status="pending",
        razorpay_order_id=rp_info["razorpay_order_id"],
        status="Confirmed" if payload.payment_method == "cod" else "Placed",
        subtotal=subtotal,
        discount_amount=discount_amount,
        gst_amount=gst_amount,
        shipping_amount=shipping_amount,
        total_amount=total_amount,
        coupon_code=applied_code,
    )
    db.add(order)
    db.flush()

    for ci in cart_items:
        prod: Product = ci.product
        if prod.stock >= ci.quantity:
            prod.stock -= ci.quantity
        db.add(
            OrderItem(
                order_id=order.id,
                product_id=prod.id,
                product_name=prod.name,
                product_image=prod.image_url,
                unit_price=float(prod.price),
                quantity=ci.quantity,
            )
        )

    db.query(CartItem).filter(CartItem.user_id == current_user.id).delete()
    db.commit()

    created = db.query(Order).options(joinedload(Order.items)).filter(Order.id == order.id).first()
    return CheckoutResponse(
        order=OrderOut.model_validate(created),
        razorpay_key_id=rp_info["razorpay_key_id"],
        razorpay_order_id=rp_info["razorpay_order_id"],
        amount_paise=rp_info["amount_paise"],
        demo_mode=rp_info["demo_mode"],
    )


@router.post("/verify-payment", response_model=OrderOut)
def verify_payment(
    payload: RazorpayVerifyRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    order = (
        db.query(Order)
        .options(joinedload(Order.items))
        .filter(Order.order_number == payload.order_number, Order.user_id == current_user.id)
        .first()
    )
    if not order:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order not found")

    if not verify_razorpay_signature(
        payload.razorpay_order_id,
        payload.razorpay_payment_id,
        payload.razorpay_signature,
    ):
        order.payment_status = "failed"
        db.commit()
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Payment signature verification failed")

    order.payment_status = "paid"
    order.razorpay_payment_id = payload.razorpay_payment_id
    order.status = "Confirmed"
    db.commit()
    db.refresh(order)
    return OrderOut.model_validate(order)


@router.get("/my", response_model=list[OrderOut])
def my_orders(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    orders = (
        db.query(Order)
        .options(joinedload(Order.items))
        .filter(Order.user_id == current_user.id)
        .order_by(Order.created_at.desc())
        .all()
    )
    return [OrderOut.model_validate(o) for o in orders]


@router.get("/track/{order_number}", response_model=OrderOut)
def track_order(order_number: str, db: Session = Depends(get_db)):
    order = (
        db.query(Order)
        .options(joinedload(Order.items))
        .filter(Order.order_number == order_number.strip().upper())
        .first()
    )
    if not order:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Order number not found")
    return OrderOut.model_validate(order)
