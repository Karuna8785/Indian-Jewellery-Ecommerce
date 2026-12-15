from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session, joinedload

from app.database import get_db
from app.deps import get_current_user
from app.models.product import Product
from app.models.user import User
from app.models.wishlist import WishlistItem
from app.routers.products import serialize_product
from app.schemas.wishlist import WishlistItemOut

router = APIRouter(prefix="/api/wishlist", tags=["Wishlist"])


def fetch_wishlist(db: Session, user_id: int) -> list[WishlistItemOut]:
    items = (
        db.query(WishlistItem)
        .options(joinedload(WishlistItem.product).joinedload(Product.category))
        .filter(WishlistItem.user_id == user_id)
        .order_by(WishlistItem.created_at.desc())
        .all()
    )
    return [
        WishlistItemOut(
            id=item.id,
            product_id=item.product_id,
            created_at=item.created_at,
            product=serialize_product(item.product),
        )
        for item in items
        if item.product is not None
    ]


@router.get("", response_model=list[WishlistItemOut])
def get_wishlist(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return fetch_wishlist(db, current_user.id)


@router.post("/{product_id}", response_model=list[WishlistItemOut])
def toggle_wishlist(
    product_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")

    existing = (
        db.query(WishlistItem)
        .filter(WishlistItem.user_id == current_user.id, WishlistItem.product_id == product_id)
        .first()
    )
    if existing:
        db.delete(existing)
    else:
        db.add(WishlistItem(user_id=current_user.id, product_id=product_id))
    db.commit()
    return fetch_wishlist(db, current_user.id)


@router.delete("/{product_id}", response_model=list[WishlistItemOut])
def remove_wishlist(
    product_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    existing = (
        db.query(WishlistItem)
        .filter(WishlistItem.user_id == current_user.id, WishlistItem.product_id == product_id)
        .first()
    )
    if existing:
        db.delete(existing)
        db.commit()
    return fetch_wishlist(db, current_user.id)
