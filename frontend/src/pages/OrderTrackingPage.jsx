import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { ordersApi } from "../api/ordersAdmin";
import { useAuth } from "../context/AuthContext";
import { formatDate, formatINR } from "../utils/formatters";
import OrderTimeline from "../components/OrderTimeline";

export default function OrderTrackingPage() {
  const [searchParams] = useSearchParams();
  const { isAuthenticated } = useAuth();
  const [orderNumber, setOrderNumber] = useState(searchParams.get("order") || "");
  const [order, setOrder] = useState(null);
  const [myOrders, setMyOrders] = useState([]);
  const [error, setError] = useState("");

  const fetchTrack = async (num) => {
    if (!num.trim()) return;
    setError("");
    try {
      const data = await ordersApi.trackOrder(num);
      setOrder(data);
    } catch (err) {
      setOrder(null);
      setError(err.message);
    }
  };

  useEffect(() => {
    const q = searchParams.get("order");
    if (q) fetchTrack(q);
  }, [searchParams]);

  useEffect(() => {
    if (isAuthenticated) {
      ordersApi.myOrders().then(setMyOrders).catch(() => {});
    }
  }, [isAuthenticated]);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchTrack(orderNumber);
  };

  return (
    <div className="container section" style={{ paddingTop: 36, maxWidth: 920 }}>
      <div className="section-header">
        <span className="section-kicker">Insured Logistics</span>
        <h1 className="section-title">Track Your JewelKart Order</h1>
      </div>

      <form onSubmit={handleSubmit} className="card" style={{ padding: 20, display: "flex", gap: 12, marginBottom: 28 }}>
        <input
          className="input"
          placeholder="Enter Order ID (e.g., JK-A1B2C3D4)"
          value={orderNumber}
          onChange={(e) => setOrderNumber(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          <Search size={17} /> Track
        </button>
      </form>

      {error && (
        <div className="card" style={{ padding: 18, color: "var(--danger)", marginBottom: 24 }}>
          {error}
        </div>
      )}

      {order && (
        <div className="card" style={{ padding: 28, marginBottom: 32 }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
            <div>
              <h3>Order #{order.order_number}</h3>
              <p style={{ color: "var(--ink-muted)", fontSize: "0.88rem" }}>
                Placed on {formatDate(order.created_at)} • Payment: {order.payment_method.toUpperCase()} ({order.payment_status})
              </p>
            </div>
            <strong style={{ fontSize: "1.2rem", color: "var(--burgundy)" }}>
              {formatINR(order.total_amount)}
            </strong>
          </div>

          <OrderTimeline status={order.status} />

          <h4 style={{ margin: "24px 0 12px" }}>Items in Shipment</h4>
          <div style={{ display: "grid", gap: 10 }}>
            {order.items.map((item) => (
              <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <img
                  src={item.product_image}
                  alt={item.product_name}
                  style={{ width: 52, height: 52, borderRadius: 8, objectFit: "cover" }}
                />
                <div style={{ flex: 1 }}>
                  <strong>{item.product_name}</strong>
                  <p style={{ fontSize: "0.85rem", color: "var(--ink-muted)" }}>Qty: {item.quantity}</p>
                </div>
                <strong>{formatINR(item.unit_price * item.quantity)}</strong>
              </div>
            ))}
          </div>
        </div>
      )}

      {myOrders.length > 0 && (
        <div>
          <h3 style={{ marginBottom: 14 }}>Your Recent Orders</h3>
          <div style={{ display: "grid", gap: 12 }}>
            {myOrders.map((o) => (
              <div
                key={o.id}
                className="card"
                style={{ padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
                onClick={() => {
                  setOrderNumber(o.order_number);
                  setOrder(o);
                }}
              >
                <div>
                  <strong>#{o.order_number}</strong>
                  <p style={{ fontSize: "0.84rem", color: "var(--ink-muted)" }}>{formatDate(o.created_at)}</p>
                </div>
                <span className="badge badge-gold">{o.status}</span>
                <strong>{formatINR(o.total_amount)}</strong>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
