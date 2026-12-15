import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatINR } from "../utils/formatters";

export default function CartDrawer() {
  const { cart, drawerOpen, setDrawerOpen, updateQuantity, removeFromCart } = useCart();

  if (!drawerOpen) return null;

  return (
    <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h3 style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <ShoppingBag size={18} /> Your Jewellery Bag ({cart.item_count})
          </h3>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            style={{ background: "none", border: "none", color: "#fff" }}
            aria-label="Close bag"
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {cart.items.length === 0 ? (
            <div style={{ textAlign: "center", padding: "48px 12px" }}>
              <p style={{ color: "var(--ink-muted)", marginBottom: 16 }}>
                Your JewelKart bag is currently empty.
              </p>
              <Link to="/catalog" className="btn btn-primary" onClick={() => setDrawerOpen(false)}>
                Browse Collections
              </Link>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 14 }}>
              {cart.items.map((item) => (
                <div key={item.id} className="drawer-item card" style={{ padding: 12, display: "flex", gap: 12 }}>
                  <img
                    src={item.product.image_url}
                    alt={item.product.name}
                    style={{ width: 68, height: 68, objectFit: "cover", borderRadius: 8 }}
                  />
                  <div style={{ flex: 1 }}>
                    <h4 style={{ fontSize: "0.95rem", marginBottom: 4 }}>{item.product.name}</h4>
                    <p style={{ fontWeight: 700, color: "var(--burgundy)", fontSize: "0.9rem" }}>
                      {formatINR(item.product.price)}
                    </p>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() =>
                          item.quantity > 1
                            ? updateQuantity(item.product_id, item.quantity - 1)
                            : removeFromCart(item.product_id)
                        }
                      >
                        <Minus size={13} />
                      </button>
                      <span style={{ fontWeight: 600 }}>{item.quantity}</span>
                      <button
                        type="button"
                        className="qty-btn"
                        onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                      >
                        <Plus size={13} />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product_id)}
                        style={{ marginLeft: "auto", background: "none", border: "none", color: "var(--danger)" }}
                        aria-label="Remove item"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.items.length > 0 && (
          <div className="drawer-footer">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span>Subtotal</span>
              <strong>{formatINR(cart.subtotal)}</strong>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14, fontSize: "0.85rem", color: "var(--ink-muted)" }}>
              <span>GST (3%) + Insured Shipping</span>
              <span>{formatINR(cart.gst_amount + cart.shipping_amount)}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <Link to="/cart" className="btn btn-outline" onClick={() => setDrawerOpen(false)}>
                View Bag
              </Link>
              <Link to="/checkout" className="btn btn-gold" onClick={() => setDrawerOpen(false)}>
                Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
