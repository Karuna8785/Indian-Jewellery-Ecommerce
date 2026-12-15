# JewelKart REST API Reference

Base URL: `http://localhost:8000` (Swagger UI available at `/docs`)

## Authentication
- `POST /api/auth/register` – Register a new customer and receive JWT
- `POST /api/auth/login` – Login with email & password
- `GET /api/auth/me` – Get authenticated user profile

## Catalog & Reviews
- `GET /api/categories` – List all 8 jewellery categories with item counts
- `GET /api/products` – Search & filter (`search`, `category`, `material`, `min_price`, `max_price`, `featured`, `sort`, `page`)
- `GET /api/products/{id}` – Product details
- `GET /api/products/{id}/reviews` – List product reviews
- `POST /api/products/{id}/reviews` – Add review (JWT required)

## Cart & Wishlist
- `GET /api/cart` – Get user cart with 3% GST & shipping breakdown
- `POST /api/cart/items` – Add product to cart
- `PUT /api/cart/items/{product_id}` – Update quantity
- `DELETE /api/cart/items/{product_id}` – Remove item
- `POST /api/cart/coupon` – Validate coupon (`FESTIVE10`, `BRIDAL15`, `WELCOME500`)
- `GET /api/wishlist` – List wishlist items
- `POST /api/wishlist/{product_id}` – Toggle wishlist item

## Orders & Admin
- `POST /api/orders/checkout` – Create order (Razorpay or COD)
- `POST /api/orders/verify-payment` – Verify Razorpay payment signature
- `GET /api/orders/my` – Logged-in customer's orders
- `GET /api/orders/track/{order_number}` – Track order status
- `GET /api/admin/stats` – Admin KPIs
- `POST /api/admin/products` – Add jewellery product
- `PUT /api/admin/products/{id}` – Update product/price/stock
- `DELETE /api/admin/products/{id}` – Delete product
- `GET /api/admin/orders` – List all orders
- `PATCH /api/admin/orders/{id}/status` – Update order status
