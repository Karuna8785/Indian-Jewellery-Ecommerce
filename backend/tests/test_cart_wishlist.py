def get_customer_token(client):
    res = client.post(
        "/api/auth/login",
        json={"email": "ananya@jewelkart.in", "password": "Customer@123"},
    )
    return res.json()["access_token"]


def test_cart_add_update_remove_and_coupon(client):
    token = get_customer_token(client)
    headers = {"Authorization": f"Bearer {token}"}

    products = client.get("/api/products").json()["items"]
    prod_id = products[0]["id"]

    add_res = client.post("/api/cart/items", json={"product_id": prod_id, "quantity": 1}, headers=headers)
    assert add_res.status_code == 201
    assert add_res.json()["item_count"] == 1

    upd_res = client.put(f"/api/cart/items/{prod_id}", json={"quantity": 2}, headers=headers)
    assert upd_res.status_code == 200
    assert upd_res.json()["item_count"] == 2

    coupon_res = client.post("/api/cart/coupon", json={"code": "FESTIVE10", "subtotal": 20000})
    assert coupon_res.status_code == 200
    assert coupon_res.json()["valid"] is True
    assert coupon_res.json()["discount_amount"] == 2000.0

    del_res = client.delete(f"/api/cart/items/{prod_id}", headers=headers)
    assert del_res.status_code == 200
    assert del_res.json()["item_count"] == 0


def test_wishlist_toggle(client):
    token = get_customer_token(client)
    headers = {"Authorization": f"Bearer {token}"}
    prod_id = client.get("/api/products").json()["items"][0]["id"]

    res1 = client.post(f"/api/wishlist/{prod_id}", headers=headers)
    assert res1.status_code == 200
    assert len(res1.json()) == 1

    res2 = client.post(f"/api/wishlist/{prod_id}", headers=headers)
    assert res2.status_code == 200
    assert len(res2.json()) == 0
