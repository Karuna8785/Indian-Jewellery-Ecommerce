from pydantic import BaseModel, Field
from app.schemas.product import ProductOut


class CartAddRequest(BaseModel):
    product_id: int
    quantity: int = Field(default=1, ge=1, le=20)


class CartUpdateRequest(BaseModel):
    quantity: int = Field(..., ge=1, le=20)


class CartItemOut(BaseModel):
    id: int
    product_id: int
    quantity: int
    product: ProductOut

    model_config = {"from_attributes": True}


class CartSummaryOut(BaseModel):
    items: list[CartItemOut]
    subtotal: float
    gst_amount: float
    shipping_amount: float
    total_amount: float
    item_count: int


class CouponValidateRequest(BaseModel):
    code: str
    subtotal: float = Field(..., ge=0)


class CouponValidateResponse(BaseModel):
    valid: bool
    code: str
    discount_amount: float
    message: str
