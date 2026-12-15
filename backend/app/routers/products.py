from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import or_
from sqlalchemy.orm import Session, joinedload

from app.database import get_db
from app.deps import get_current_user
from app.models.category import Category
from app.models.product import Product
from app.models.review import Review
from app.models.user import User
from app.schemas.product import ProductListResponse, ProductOut, ReviewCreate, ReviewOut

router = APIRouter(prefix="/api/products", tags=["Products"])


def serialize_product(prod: Product) -> ProductOut:
    return ProductOut(
        id=prod.id,
        category_id=prod.category_id,
        category_name=prod.category.name if prod.category else None,
        category_slug=prod.category.slug if prod.category else None,
        name=prod.name,
        slug=prod.slug,
        description=prod.description,
        price=float(prod.price),
        original_price=float(prod.original_price) if prod.original_price is not None else None,
        material=prod.material,
        purity=prod.purity,
        weight_grams=prod.weight_grams,
        stock=prod.stock,
        image_url=prod.image_url,
        gallery_urls=prod.gallery_urls or [prod.image_url],
        is_featured=prod.is_featured,
        rating=float(prod.rating),
        review_count=prod.review_count,
        created_at=prod.created_at,
    )


@router.get("", response_model=ProductListResponse)
def list_products(
    search: str | None = None,
    category: str | None = None,
    material: str | None = None,
    min_price: float | None = Query(default=None, ge=0),
    max_price: float | None = Query(default=None, ge=0),
    featured: bool | None = None,
    sort: str = "featured",
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=24, ge=1, le=100),
    db: Session = Depends(get_db),
):
    query = db.query(Product).options(joinedload(Product.category))

    if search:
        term = f"%{search.strip()}%"
        query = query.filter(
            or_(
                Product.name.ilike(term),
                Product.description.ilike(term),
                Product.material.ilike(term),
            )
        )
    if category:
        query = query.join(Category).filter(Category.slug == category)
    if material:
        query = query.filter(Product.material.ilike(material.strip()))
    if min_price is not None:
        query = query.filter(Product.price >= min_price)
    if max_price is not None:
        query = query.filter(Product.price <= max_price)
    if featured is not None:
        query = query.filter(Product.is_featured == featured)

    if sort == "price_asc":
        query = query.order_by(Product.price.asc())
    elif sort == "price_desc":
        query = query.order_by(Product.price.desc())
    elif sort == "newest":
        query = query.order_by(Product.created_at.desc())
    else:
        query = query.order_by(Product.is_featured.desc(), Product.id.asc())

    total = query.count()
    items = query.offset((page - 1) * page_size).limit(page_size).all()
    return ProductListResponse(
        items=[serialize_product(p) for p in items],
        total=total,
        page=page,
        page_size=page_size,
    )


@router.get("/{product_id}", response_model=ProductOut)
def get_product(product_id: int, db: Session = Depends(get_db)):
    prod = db.query(Product).options(joinedload(Product.category)).filter(Product.id == product_id).first()
    if not prod:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return serialize_product(prod)


@router.get("/{product_id}/reviews", response_model=list[ReviewOut])
def get_reviews(product_id: int, db: Session = Depends(get_db)):
    return (
        db.query(Review)
        .filter(Review.product_id == product_id)
        .order_by(Review.created_at.desc())
        .all()
    )


@router.post("/{product_id}/reviews", response_model=ReviewOut, status_code=status.HTTP_201_CREATED)
def add_review(
    product_id: int,
    payload: ReviewCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    prod = db.query(Product).filter(Product.id == product_id).first()
    if not prod:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")

    review = Review(
        product_id=product_id,
        user_id=current_user.id,
        author_name=current_user.full_name,
        rating=payload.rating,
        comment=payload.comment.strip(),
    )
    db.add(review)
    db.flush()

    all_reviews = db.query(Review).filter(Review.product_id == product_id).all()
    prod.review_count = len(all_reviews)
    prod.rating = round(sum(r.rating for r in all_reviews) / len(all_reviews), 2)
    db.commit()
    db.refresh(review)
    return review
