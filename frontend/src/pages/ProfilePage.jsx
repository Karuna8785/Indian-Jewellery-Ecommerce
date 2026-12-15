import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ordersApi } from "../api/ordersAdmin";
import { useAuth } from "../context/AuthContext";
import { formatDate, formatINR } from "../utils/formatters";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    ordersApi.myOrders().then(setOrders).catch(() => {});
  }, []);

  return (
    <div className="container section" style={{ paddingTop: 36, maxWidth: 900 }}>
      <div className="card" style={{ padding: 28, marginBottom: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div>
          <span className="badge badge-gold">{user?.role?.toUpperCase()}</span>
          <h1 style={{ marginTop: 8 }}>{user?.full_name}</h1>
          <p style={{ color: "var(--ink-muted)" }}>{user?.email} {user?.phone ? `• ${user.phone}` : ""}</p>
        </div>
        <button type="button" className="btn btn-outline" onClick={logout}>
          Sign Out
        </button>
      </div>

      <h2 style={{ marginBottom: 16 }}>Order History ({orders.length})</h2>
      {orders.length === 0 ? (
        <div className="card" style={{ padding: 32, textAlign: "center" }}>
          <p style={{ color: "var(--ink-muted)", marginBottom: 14 }}>You haven’t placed any orders yet.</p>
          <Link to="/catalog" className="btn btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <div style={{ display: "grid", gap: 14 }}>
          {orders.map((o) => (
            <div key={o.id} className="card" style={{ padding: 18, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
              <div>
                <strong>Order #{o.order_number}</strong>
                <p style={{ fontSize: "0.85rem", color: "var(--ink-muted)" }}>
                  {formatDate(o.created_at)} • {o.items.length} item(s)
                </p>
              </div>
              <span className="badge badge-burgundy">{o.status}</span>
              <strong>{formatINR(o.total_amount)}</strong>
              <Link to={`/track-order?order=${o.order_number}`} className="btn btn-outline btn-sm">
                Track
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
