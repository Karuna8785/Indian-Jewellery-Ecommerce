# JewelKart – Traditional Indian Jewellery Store

A full-stack e-commerce web application crafted for exploring, selecting, and purchasing traditional & contemporary Indian jewellery online. Designed with a royal **Burgundy, Cream & Gold** aesthetic.

## Features
- **Home Page**: Curated hero showcase, festive offers, 8 jewellery categories, trending collections, trust badges, and testimonials.
- **8 Jewellery Categories**: Gold Jewellery, Silver Jewellery, Diamond Jewellery, Bridal Jewellery, Earrings, Necklaces, Bangles, and Rings.
- **Search & Multi-Facet Filter**: Search by name/description, filter by category, material (Gold, Silver, Diamond, Kundan, Polki, Oxidised, Temple), price range, and sort order.
- **Product Detail Page**: High-resolution gallery, purity/weight specifications, availability badge, Add to Cart, Wishlist toggle, and verified customer reviews.
- **Shopping Cart & Wishlist**: Slide-over cart drawer + full cart page, quantity controls, coupon codes (`FESTIVE10`, `BRIDAL15`, `WELCOME500`), and persistent wishlist.
- **JWT Authentication**: Customer registration, login, and role-based Admin access.
- **Checkout & Razorpay Integration**: Shipping address form, Razorpay online payment (plus test/demo mode), and Cash on Delivery.
- **Order Tracking**: Real-time order status timeline (`Placed` → `Confirmed` → `Crafting` → `Shipped` → `Delivered`).
- **Admin Dashboard**: KPI overview, add/edit/delete products, inline price & stock updates, and order status management.

## Tech Stack
- **Frontend**: React 18, Vite, JavaScript, CSS3 (Burgundy `#5C0A1E`, Cream `#FDF8F0`, Gold `#D4AF37`)
- **Backend**: Python, FastAPI, SQLAlchemy 2.0, Pydantic
- **Database**: MySQL 8.0 (with local SQLite fallback for quick development)
- **Auth**: JWT (`PyJWT`) + `passlib` / `bcrypt`
- **Payments**: Razorpay Checkout API

## Quick Start
1. Copy `.env.example` to `.env` and configure MySQL, JWT, and Razorpay keys.
2. Start backend:
   ```bash
   cd backend
   pip install -r requirements.txt
   uvicorn app.main:app --reload --port 8000
   ```
3. Start frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Or run everything with Docker:
   ```bash
   docker-compose up --build
   ```
