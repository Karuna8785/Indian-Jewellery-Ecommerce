from datetime import datetime
from pydantic import BaseModel, Field


class CheckoutRequest(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=120)
    email: str = Field(..., min_length=5, max_length=180)
    phone: str = Field(..., min_length=8, max_length=20)
    address_line: str = Field(..., min_length=5, max_length=255)
    city: str = Field(..., min_length=2, max_length=100)
    state: str = Field(..., min_length=2, max_length=100)
    pincode: str = Field(..., min_length=5, max_length=15)
    payment_method: str = Field(default="razorpay", pattern="^(razorpay|cod)$")
    coupon_code: str | None = None


class RazorpayVerifyRequest(BaseModel):
    order_number: str
    razorpay_order_id: str
    razorpay_payment_id: str
    razorpay_signature: str


class OrderItemOut(BaseModel):
    id: int
    product_id: int
    product_name: str
    product_image: str
    unit_price: float
    quantity: int

    model_config = {"from_attributes": True}


class OrderOut(BaseModel):
    id: int
    order_number: str
    user_id: int
    full_name: str
    email: str
    phone: str
    address_line: str
    city: str
    state: str
    pincode: str
    payment_method: str
    payment_status: str
    razorpay_order_id: str | None = None
    razorpay_payment_id: str | None = None
    status: str
    subtotal: float
    discount_amount: float
    gst_amount: float
    shipping_amount: float
    total_amount: float
    coupon_code: str | None = None
    created_at: datetime
    items: list[OrderItemOut] = []

    model_config = {"from_attributes": True}


class CheckoutResponse(BaseModel):
    order: OrderOut
    razorpay_key_id: str | None = None
    razorpay_order_id: str | None = None
    amount_paise: int = 0
    demo_mode: bool = False


class OrderStatusUpdate(BaseModel):
    status: str = Field(..., pattern="^(Placed|Confirmed|Crafting|Shipped|Delivered|Cancelled)$")
