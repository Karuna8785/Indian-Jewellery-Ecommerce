def test_categories_seeded(client):
    res = client.get("/api/categories")
    assert res.status_code == 200
    cats = res.json()
    assert len(cats) == 8
    slugs = {c["slug"] for c in cats}
    assert "gold-jewellery" in slugs
    assert "bridal-jewellery" in slugs


def test_product_search_and_filters(client):
    res = client.get("/api/products?search=Kundan")
    assert res.status_code == 200
    data = res.json()
    assert data["total"] >= 1
    assert any("Kundan" in item["name"] for item in data["items"])

    silver_res = client.get("/api/products?material=Silver&max_price=10000")
    assert silver_res.status_code == 200
    silver_items = silver_res.json()["items"]
    assert len(silver_items) >= 1
    assert all(item["material"] == "Silver" and item["price"] <= 10000 for item in silver_items)


def test_product_detail_not_found(client):
    res = client.get("/api/products/999999")
    assert res.status_code == 404
