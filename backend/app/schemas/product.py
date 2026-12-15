from datetime import datetime
from pydantic import BaseModel, Field


class ReviewCreate(BaseModel):
    rating: int = Field(..., ge=1, le=5)
    comment: str = Field(..., min_length=3, max_length=1000)


class ReviewOut(BaseModel):
    id: int
    product_id: int
    user_id: int
    author_name: str
    rating: int
    comment: str
    created_at: datetime

    model_config = {"from_attributes": True}


class ProductBase(BaseModel):
    category_id: int
    name: str = Field(..., min_length=2, max_length=200)
    description: str = Field(..., min_length=5)
    price: float = Field(..., gt=0)
    original_price: float | None = Field(default=None, gt=0)
    material: str = Field(..., min_length=2, max_length=80)
    purity: str | None = Field(default=None, max_length=60)
    weight_grams: float | None = Field(default=None, ge=0)
    stock: int = Field(default=10, ge=0)
    image_url: str = Field(..., min_length=4, max_length=500)
    gallery_urls: list[str] | None = None
    is_featured: bool = False


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    category_id: int | None = None
    name: str | None = Field(default=None, min_length=2, max_length=200)
    description: str | None = None
    price: float | None = Field(default=None, gt=0)
    original_price: float | None = Field(default=None, gt=0)
    material: str | None = None
    purity: str | None = None
    weight_grams: float | None = Field(default=None, ge=0)
    stock: int | None = Field(default=None, ge=0)
    image_url: str | None = None
    gallery_urls: list[str] | None = None
    is_featured: bool | None = None


class ProductOut(BaseModel):
    id: int
    category_id: int
    category_name: str | None = None
    category_slug: str | None = None
    name: str
    slug: str
    description: str
    price: float
    original_price: float | None = None
    material: str
    purity: str | None = None
    weight_grams: float | None = None
    stock: int
    image_url: str
    gallery_urls: list[str] | None = None
    is_featured: bool
    rating: float
    review_count: int
    created_at: datetime

    model_config = {"from_attributes": True}


class ProductListResponse(BaseModel):
    items: list[ProductOut]
    total: int
    page: int
    page_size: int
