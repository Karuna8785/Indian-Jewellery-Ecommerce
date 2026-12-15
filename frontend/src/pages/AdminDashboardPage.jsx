import { useEffect, useState } from "react";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { adminApi } from "../api/ordersAdmin";
import { productsApi } from "../api/products";
import { useToast } from "../context/ToastContext";
import { formatDate, formatINR } from "../utils/formatters";
import AdminStats from "../components/AdminStats";
import AdminProductForm from "../components/AdminProductForm";

const ORDER_STATUSES = ["Placed", "Confirmed", "Crafting", "Shipped", "Delivered", "Cancelled"];

export default function AdminDashboardPage() {
  const { showToast } = useToast();
  const [tab, setTab] = useState("products");
  const [stats, setStats] = useState(null);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const loadAll = async () => {
    const [st, cats, prods, ords] = await Promise.all([
      adminApi.getStats(),
      productsApi.listCategories(),
      productsApi.listProducts({ page_size: 100 }),
      adminApi.listOrders(),
    ]);
    setStats(st);
    setCategories(cats);
    setProducts(prods.items || []);
    setOrders(ords);
  };

  useEffect(() => {
    loadAll().catch((e) => showToast(e.message, "error"));
  }, [showToast]);

  const handleSaveProduct = async (payload) => {
    try {
      if (editing) {
        await adminApi.updateProduct(editing.id, payload);
        showToast("Product updated successfully");
      } else {
        await adminApi.createProduct(payload);
        showToast("New jewellery added to catalog");
      }
      setModalOpen(false);
      setEditing(null);
      loadAll();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const handleDeleteProduct = async (id, name) => {
    try {
      await adminApi.deleteProduct(id);
      showToast(`Deleted ${name}`);
      loadAll();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await adminApi.updateOrderStatus(orderId, newStatus);
      showToast(`Order updated to ${newStatus}`);
      loadAll();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  return (
    <div className="container section" style={{ paddingTop: 36 }}>
      <div className="catalog-header">
        <div>
          <span className="section-kicker">Management Console</span>
          <h1>JewelKart Admin Dashboard</h1>
        </div>
        <button
          type="button"
          className="btn btn-gold"
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
        >
          <Plus size={17} /> Add Jewellery
        </button>
      </div>

      <AdminStats stats={stats} />

      <div style={{ display: "flex", gap: 12, margin: "28px 0 18px" }}>
        <button
          type="button"
          className={`btn ${tab === "products" ? "btn-primary" : "btn-outline"}`}
          onClick={() => setTab("products")}
        >
          Products &amp; Pricing ({products.length})
        </button>
        <button
          type="button"
          className={`btn ${tab === "orders" ? "btn-primary" : "btn-outline"}`}
          onClick={() => setTab("orders")}
        >
          Orders ({orders.length})
        </button>
      </div>

      {tab === "products" ? (
        <div className="card table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Jewellery</th>
                <th>Category</th>
                <th>Material</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <img src={p.image_url} alt={p.name} style={{ width: 42, height: 42, borderRadius: 6 }} />
                      <strong>{p.name}</strong>
                    </div>
                  </td>
                  <td>{p.category_name}</td>
                  <td>{p.material}</td>
                  <td><strong>{formatINR(p.price)}</strong></td>
                  <td>{p.stock}</td>
                  <td>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          setEditing(p);
                          setModalOpen(true);
                        }}
                      >
                        <Edit3 size={14} /> Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm"
                        style={{ background: "#fdecec", color: "var(--danger)" }}
                        onClick={() => handleDeleteProduct(p.id, p.name)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td><strong>{o.order_number}</strong></td>
                  <td>{o.full_name} ({o.city})</td>
                  <td>{formatDate(o.created_at)}</td>
                  <td><strong>{formatINR(o.total_amount)}</strong></td>
                  <td>{o.payment_method.toUpperCase()} ({o.payment_status})</td>
                  <td>
                    <select
                      className="select"
                      style={{ width: 150 }}
                      value={o.status}
                      onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    >
                      {ORDER_STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <AdminProductForm
          categories={categories}
          initial={editing}
          onSubmit={handleSaveProduct}
          onClose={() => {
            setModalOpen(false);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}
