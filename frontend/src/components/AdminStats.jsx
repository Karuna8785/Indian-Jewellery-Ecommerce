import { AlertTriangle, IndianRupee, Package, ShoppingCart, Users } from "lucide-react";
import { formatINR } from "../utils/formatters";

export default function AdminStats({ stats }) {
  if (!stats) return null;

  const cards = [
    { label: "Total Revenue", value: formatINR(stats.total_revenue), icon: IndianRupee },
    { label: "Total Orders", value: stats.total_orders, icon: ShoppingCart },
    { label: "Jewellery Pieces", value: stats.total_products, icon: Package },
    { label: "Low Stock Alerts", value: stats.low_stock_products, icon: AlertTriangle },
    { label: "Customers", value: stats.total_customers, icon: Users },
  ];

  return (
    <div className="admin-stats-grid">
      {cards.map((c) => {
        const Icon = c.icon;
        return (
          <div key={c.label} className="card admin-stat-card">
            <div className="stat-icon">
              <Icon size={20} />
            </div>
            <div>
              <span className="stat-label">{c.label}</span>
              <strong className="stat-value">{c.value}</strong>
            </div>
          </div>
        );
      })}
    </div>
  );
}
