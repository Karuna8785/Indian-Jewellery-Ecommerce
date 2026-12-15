import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ordersApi } from "../api/ordersAdmin";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatINR } from "../utils/formatters";
import RazorpayModal from "../components/RazorpayModal";

export default function CheckoutPage() {
  const { user } = useAuth();
  const { cart, coupon, refreshCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: user?.full_name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address_line: "",
    city: "",
    state: "",
    pincode: "",
    payment_method: "razorpay",
  });
  const [submitting, setSubmitting] = useState(false);
  const [razorpaySession, setRazorpaySession] = useState(null);

  const discount = coupon?.discount_amount || 0;
  const finalTotal = Math.max(cart.total_amount - discount, 0);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await ordersApi.checkout({
        ...form,
        coupon_code: coupon?.code || null,
      });

      if (form.payment_method === "razorpay") {
        setRazorpaySession(res);
      } else {
        await refreshCart();
        showToast(`Order ${res.order.order_number} confirmed!`);
        navigate(`/track-order?order=${res.order.order_number}`);
      }
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRazorpaySuccess = async (verifyPayload) => {
    try {
      const verified = await ordersApi.verifyPayment(verifyPayload);
      setRazorpaySession(null);
      await refreshCart();
      showToast(`Payment successful! Order ${verified.order_number} confirmed.`);
      navigate(`/track-order?order=${verified.order_number}`);
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  return (
    <div className="container section" style={{ paddingTop: 36 }}>
      <h1 style={{ marginBottom: 24 }}>Secure Checkout</h1>

      <div className="cart-layout">
        <form onSubmit={handleCheckout} className="card" style={{ padding: 28, display: "grid", gap: 14 }}>
          <h3>Shipping &amp; Contact Details</h3>

          <div className="grid-2">
            <div>
              <label>Full Name</label>
              <input
                className="input"
                required
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              />
            </div>
            <div>
              <label>Phone Number</label>
              <input
                className="input"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label>Email</label>
            <input
              type="email"
              className="input"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div>
            <label>Delivery Address</label>
            <input
              className="input"
              placeholder="House no., Street, Landmark"
              required
              value={form.address_line}
              onChange={(e) => setForm({ ...form, address_line: e.target.value })}
            />
          </div>

          <div className="grid-3">
            <div>
              <label>City</label>
              <input
                className="input"
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
              />
            </div>
            <div>
              <label>State</label>
              <input
                className="input"
                required
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
              />
            </div>
            <div>
              <label>Pincode</label>
              <input
                className="input"
                required
                value={form.pincode}
                onChange={(e) => setForm({ ...form, pincode: e.target.value })}
              />
            </div>
          </div>

          <h3 style={{ marginTop: 10 }}>Payment Option</h3>
          <div style={{ display: "grid", gap: 10 }}>
            <label className="card" style={{ padding: 12, display: "flex", alignItems: "center", gap: 10 }}>
              <input
                type="radio"
                name="payment_method"
                value="razorpay"
                checked={form.payment_method === "razorpay"}
                onChange={(e) => setForm({ ...form, payment_method: e.target.value })}
              />
              <span>Razorpay Online (UPI, Cards, NetBanking, Wallets)</span>
            </label>
            <label className="card" style={{ padding: 12, display: "flex", alignItems: "center", gap: 10 }}>
              <input
                type="radio"
                name="payment_method"
                value="cod"
                checked={form.payment_method === "cod"}
                onChange={(e) => setForm({ ...form, payment_method: e.target.value })}
              />
              <span>Cash on Delivery (Insured Courier)</span>
            </label>
          </div>

          <button type="submit" className="btn btn-gold" disabled={submitting || cart.items.length === 0}>
            {submitting ? "Processing..." : `Place Order (${formatINR(finalTotal)})`}
          </button>
        </form>

        <aside className="card" style={{ padding: 24, height: "fit-content" }}>
          <h3 style={{ marginBottom: 14 }}>Order Items ({cart.item_count})</h3>
          <div style={{ display: "grid", gap: 10, marginBottom: 16 }}>
            {cart.items.map((item) => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem" }}>
                <span>{item.product.name} × {item.quantity}</span>
                <strong>{formatINR(item.product.price * item.quantity)}</strong>
              </div>
            ))}
          </div>
          <div className="summary-lines">
            <div><span>Subtotal</span><span>{formatINR(cart.subtotal)}</span></div>
            {discount > 0 && (
              <div style={{ color: "var(--success)" }}><span>Discount</span><span>-{formatINR(discount)}</span></div>
            )}
            <div><span>GST (3%)</span><span>{formatINR(cart.gst_amount)}</span></div>
            <div><span>Shipping</span><span>{cart.shipping_amount === 0 ? "FREE" : formatINR(cart.shipping_amount)}</span></div>
            <div className="summary-total"><span>Total Payable</span><span>{formatINR(finalTotal)}</span></div>
          </div>
        </aside>
      </div>

      <RazorpayModal
        checkoutData={razorpaySession}
        onSuccess={handleRazorpaySuccess}
        onClose={() => setRazorpaySession(null)}
      />
    </div>
  );
}
