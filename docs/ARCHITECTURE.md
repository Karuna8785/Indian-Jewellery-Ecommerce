# JewelKart Architecture

## System Overview
JewelKart follows a decoupled three-tier architecture:
1. **React + Vite SPA (`frontend/`)**: Responsive storefront styled in Burgundy (`#5C0A1E`), Cream (`#FDF8F0`), and Gold (`#D4AF37`).
2. **FastAPI REST API (`backend/app/`)**: Stateless JWT-authenticated API handling catalog queries, cart/wishlist persistence, checkout, Razorpay verification, order tracking, and admin CRUD.
3. **MySQL 8.0 (`database/schema.sql`)**: Relational store for users, categories, products, carts, wishlists, coupons, orders, order items, and reviews (with SQLite support for local development).

## Core Domain Entities
- `User` (`customer` | `admin`)
- `Category` (8 traditional Indian jewellery categories)
- `Product` (material, purity, weight in grams, stock, gallery, rating)
- `CartItem` & `WishlistItem` (per-user persistence)
- `Order` & `OrderItem` (shipping details, Razorpay/COD status, lifecycle tracking)
- `Coupon` & `Review`
