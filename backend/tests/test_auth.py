def test_register_and_login(client):
    reg_res = client.post(
        "/api/auth/register",
        json={
            "full_name": "Meera Nair",
            "email": "meera@example.com",
            "phone": "9876543210",
            "password": "Password123",
        },
    )
    assert reg_res.status_code == 201
    data = reg_res.json()
    assert "access_token" in data
    assert data["user"]["email"] == "meera@example.com"

    login_res = client.post(
        "/api/auth/login",
        json={"email": "meera@example.com", "password": "Password123"},
    )
    assert login_res.status_code == 200
    token = login_res.json()["access_token"]

    me_res = client.get("/api/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert me_res.status_code == 200
    assert me_res.json()["full_name"] == "Meera Nair"


def test_login_invalid_credentials(client):
    res = client.post(
        "/api/auth/login",
        json={"email": "ananya@jewelkart.in", "password": "WrongPassword"},
    )
    assert res.status_code == 401
