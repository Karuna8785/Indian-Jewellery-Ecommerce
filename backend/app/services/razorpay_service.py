import hashlib
import hmac
import uuid

import razorpay

from app.config import get_settings


def create_razorpay_order(amount_rupees: float, receipt: str) -> dict:
    """Create a Razorpay order if credentials are configured, else return a demo order."""
    settings = get_settings()
    amount_paise = int(round(amount_rupees * 100))

    if settings.razorpay_key_id and settings.razorpay_key_secret:
        client = razorpay.Client(auth=(settings.razorpay_key_id, settings.razorpay_key_secret))
        order = client.order.create(
            {
                "amount": amount_paise,
                "currency": "INR",
                "receipt": receipt,
                "payment_capture": 1,
            }
        )
        return {
            "razorpay_order_id": order["id"],
            "razorpay_key_id": settings.razorpay_key_id,
            "amount_paise": amount_paise,
            "demo_mode": False,
        }

    return {
        "razorpay_order_id": f"order_demo_{uuid.uuid4().hex[:14]}",
        "razorpay_key_id": "rzp_test_jewelkart_demo",
        "amount_paise": amount_paise,
        "demo_mode": True,
    }


def verify_razorpay_signature(
    razorpay_order_id: str,
    razorpay_payment_id: str,
    razorpay_signature: str,
) -> bool:
    """Verify Razorpay payment signature (accepts demo signatures in demo mode)."""
    settings = get_settings()
    if not (settings.razorpay_key_id and settings.razorpay_key_secret):
        return razorpay_order_id.startswith("order_demo_") and bool(razorpay_payment_id)

    body = f"{razorpay_order_id}|{razorpay_payment_id}".encode("utf-8")
    expected = hmac.new(
        settings.razorpay_key_secret.encode("utf-8"),
        body,
        hashlib.sha256,
    ).hexdigest()
    return hmac.compare_digest(expected, razorpay_signature)
