from pydantic import BaseModel


class CategoryOut(BaseModel):
    id: int
    name: str
    slug: str
    description: str | None = None
    image_url: str | None = None
    display_order: int
    product_count: int = 0

    model_config = {"from_attributes": True}
