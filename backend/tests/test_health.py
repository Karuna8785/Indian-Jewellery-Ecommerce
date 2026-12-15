def test_health_endpoint(client):
    res = client.get("/api/health")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "ok"
    assert data["service"] == "JewelKart API"


def test_openapi_schema_available(client):
    res = client.get("/openapi.json")
    assert res.status_code == 200
    assert "paths" in res.json()
