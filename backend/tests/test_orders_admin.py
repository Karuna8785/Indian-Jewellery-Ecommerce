def login_as(client, email, password):
    res = client.post("/api/auth/login", json={"email": email, "password": password})
    return res.json()["access_token"]


def test_checkout_verify_and_track_order(client):
    token = login_as(client, "ananya@jewelkart.in", "Customer@123")
    headers = {"Authorization": f"Bearer {token}"}
    prod_id = client.get("/api/products").json()["items"][0]["id"]

    client.post("/api/cart/items", json={"product_id": prod_id, "quantity": 1}, headers=headers)
    checkout_res = client.post(
        "/api/orders/checkout",
        json={
            "full_name": "Ananya Sharma",
            "email": "ananya@jewelkart.in",
            "phone": "9811223344",
            "address_line": "42 MG Road, Johari Bazaar",
            "city": "Jaipur",
            "state": "Rajasthan",
            "pincode": "302003",
            "payment_method": "razorpay",
            "coupon_code": "FESTIVE10",
        },
        headers=headers,
    )
    assert checkout_res.status_code == 201
    order_number = checkout_res.json()["order"]["order_number"]
    rp_order_id = checkout_res.json()["razorpay_order_id"]

    verify_res = client.post(
        "/api/orders/verify-payment",
        json={
            "order_number": order_number,
            "razorpay_order_id": rp_order_id,
            "razorpay_payment_id": "pay_demo_123456",
            "razorpay_signature": "demo_sig",
        },
        headers=headers,
    )
    assert verify_res.status_code == 200
    assert verify_res.json()["payment_status"] == "paid"
    assert verify_res.json()["status"] == "Confirmed"

    track_res = client.get(f"/api/orders/track/{order_number}")
    assert track_res.status_code == 200
    assert track_res.json()["order_number"] == order_number


def test_admin_product_and_order_management(client):
    admin_token = login_as(client, "admin@jewelkart.in", "Admin@123")
    headers = {"Authorization": f"Bearer {admin_token}"}

    stats_res = client.get("/api/admin/stats", headers=headers)
    assert stats_res.status_code == 200
    assert stats_res.json()["total_products"] >= 20

    cat_id = client.get("/api/categories").json()[0]["id"]
    create_res = client.post(
        "/api/admin/products",
        json={
            "category_id": cat_id,
            "name": "Royal Kundan Maang Tikka",
            "description": "Handcrafted 22K gold plated bridal maang tikka.",
            "price": 9500.0,
            "material": "Kundan",
            "purity": "22K Gold Plated",
            "weight_grams": 18.0,
            "stock": 12,
            "image_url": "/assets/prod-bridal-kundan.svg",
            "is_featured": True,
        },
        headers=headers,
    )
    assert create_res.status_code == 201
    prod_id = create_res.json()["id"]

    upd_res = client.put(f"/api/admin/products/{prod_id}", json={"price": 8999.0}, headers=headers)
    assert upd_res.status_code == 200
    assert upd_res.json()["price"] == 8999.0
