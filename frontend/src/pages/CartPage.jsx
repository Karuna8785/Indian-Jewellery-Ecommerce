import { useState } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, Tag, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatINR } from "../utils/formatters";

export default function CartPage() {
  const { cart, coupon, updateQuantity, removeFromCart, applyCoupon, removeCoupon } = useCart();
  const { showToast } = useToast();
  const [codeInput, setCodeInput] = useState("");

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    const res = await applyCoupon(codeInput);
    showToast(res.message, res.valid ? "info" : "error");
  };

  const discount = coupon?.discount_amount || 0;
  const finalTotal = Math.max(cart.total_amount - discount, 0);

  return (
    <div className="container section" style={{ paddingTop: 36 }}>
      <h1 style={{ marginBottom: 24 }}>Shopping Bag ({cart.item_count} items)</h1>

      {cart.items.length === 0 ? (
        <div className="card" style={{ padding: 48, textAlign: "center" }}>
          <h3>Your jewellery bag is empty</h3>
          <p style={{ color: "var(--ink-muted)", margin: "10px 0 20px" }}>
            Explore our 22K Gold, Kundan Bridal, and Diamond collections.
          </p>
          <Link to="/catalog" className="btn btn-primary">
            Explore Jewellery
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div style={{ display: "grid", gap: 16 }}>
            {cart.items.map((item) => (
              <div key={item.id} className="card cart-row">
                <img src={item.product.image_url} alt={item.product.name} />
                <div style={{ flex: 1 }}>
                  <Link to={`/product/${item.product_id}`}>
                    <h3>{item.product.name}</h3>
                  </Link>
                  <p style={{ color: "var(--ink-muted)", fontSize: "0.86rem" }}>
                    {item.product.material} • {item.product.purity}
                  </p>
                  <strong style={{ color: "var(--burgundy)", fontSize: "1.05rem" }}>
                    {formatINR(item.product.price)}
                  </strong>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() =>
                      item.quantity > 1
                        ? updateQuantity(item.product_id, item.quantity - 1)
                        : removeFromCart(item.product_id)
                    }
                  >
                    <Minus size={14} />
                  </button>
                  <span style={{ fontWeight: 700 }}>{item.quantity}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                  >
                    <Plus size={14} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.product_id)}
                    style={{ background: "none", border: "none", color: "var(--danger)", marginLeft: 8 }}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="card" style={{ padding: 24, height: "fit-content" }}>
            <h3 style={{ marginBottom: 16 }}>Order Summary</h3>

            <form onSubmit={handleApplyCoupon} style={{ display: "flex", gap: 8, marginBottom: 18 }}>
              <input
                className="input"
                placeholder="Coupon (FESTIVE10, BRIDAL15)"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
              />
              <button type="submit" className="btn btn-outline btn-sm">
                <Tag size={14} /> Apply
              </button>
            </form>

            {coupon && (
              <div className="badge badge-success" style={{ marginBottom: 14, display: "flex", justifyContent: "space-between" }}>
                <span>Applied: {coupon.code} (-{formatINR(discount)})</span>
                <button type="button" onClick={removeCoupon} style={{ background: "none", border: "none", fontWeight: 700 }}>
                  ×
                </button>
              </div>
            )}

            <div className="summary-lines">
              <div><span>Subtotal</span><span>{formatINR(cart.subtotal)}</span></div>
              {discount > 0 && (
                <div style={{ color: "var(--success)" }}>
                  <span>Coupon Discount</span><span>-{formatINR(discount)}</span>
                </div>
              )}
              <div><span>GST (3%)</span><span>{formatINR(cart.gst_amount)}</span></div>
              <div>
                <span>Insured Shipping</span>
                <span>{cart.shipping_amount === 0 ? "FREE" : formatINR(cart.shipping_amount)}</span>
              </div>
              <div className="summary-total">
                <span>Total</span><span>{formatINR(finalTotal)}</span>
              </div>
            </div>

            <Link to="/checkout" className="btn btn-gold" style={{ width: "100%", marginTop: 18 }}>
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
