import { useState } from "react";
import { X } from "lucide-react";

export default function AdminProductForm({ categories = [], initial, onSubmit, onClose }) {
  const [form, setForm] = useState({
    category_id: initial?.category_id || (categories[0]?.id ?? 1),
    name: initial?.name || "",
    description: initial?.description || "",
    price: initial?.price || "",
    original_price: initial?.original_price || "",
    material: initial?.material || "Gold",
    purity: initial?.purity || "22K (916) Hallmark",
    weight_grams: initial?.weight_grams || "",
    stock: initial?.stock ?? 10,
    image_url: initial?.image_url || "/assets/prod-bridal-kundan.svg",
    is_featured: initial?.is_featured || false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      category_id: Number(form.category_id),
      price: Number(form.price),
      original_price: form.original_price ? Number(form.original_price) : null,
      weight_grams: form.weight_grams ? Number(form.weight_grams) : null,
      stock: Number(form.stock),
    });
  };

  return (
    <div className="drawer-backdrop" style={{ justifyContent: "center", alignItems: "center" }}>
      <div className="card" style={{ width: "min(560px, 94vw)", maxHeight: "90vh", overflowY: "auto", padding: 24, position: "relative" }}>
        <button
          type="button"
          onClick={onClose}
          style={{ position: "absolute", top: 14, right: 14, background: "none", border: "none" }}
        >
          <X size={20} />
        </button>

        <h3 style={{ marginBottom: 16 }}>{initial ? "Edit Jewellery Piece" : "Add New Jewellery"}</h3>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
          <div className="grid-2">
            <div>
              <label>Category</label>
              <select
                className="select"
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label>Material</label>
              <select
                className="select"
                value={form.material}
                onChange={(e) => setForm({ ...form, material: e.target.value })}
              >
                {["Gold", "Silver", "Diamond", "Kundan", "Polki"].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label>Product Name</label>
            <input
              className="input"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div>
            <label>Description</label>
            <textarea
              className="textarea"
              rows={3}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="grid-3">
            <div>
              <label>Price (₹)</label>
              <input
                type="number"
                className="input"
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>
            <div>
              <label>MRP (₹)</label>
              <input
                type="number"
                className="input"
                value={form.original_price}
                onChange={(e) => setForm({ ...form, original_price: e.target.value })}
              />
            </div>
            <div>
              <label>Stock</label>
              <input
                type="number"
                className="input"
                required
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
              />
            </div>
          </div>

          <div className="grid-2">
            <div>
              <label>Purity</label>
              <input
                className="input"
                value={form.purity}
                onChange={(e) => setForm({ ...form, purity: e.target.value })}
              />
            </div>
            <div>
              <label>Weight (grams)</label>
              <input
                type="number"
                step="0.1"
                className="input"
                value={form.weight_grams}
                onChange={(e) => setForm({ ...form, weight_grams: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label>Image URL</label>
            <input
              className="input"
              required
              value={form.image_url}
              onChange={(e) => setForm({ ...form, image_url: e.target.value })}
            />
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
            />
            Feature on Home Page
          </label>

          <button type="submit" className="btn btn-primary">
            {initial ? "Save Changes" : "Create Product"}
          </button>
        </form>
      </div>
    </div>
  );
}
