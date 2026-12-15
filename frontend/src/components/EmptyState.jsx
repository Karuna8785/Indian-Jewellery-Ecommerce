import { Link } from "react-router-dom";

export default function EmptyState({ title, description, ctaLabel = "Explore Collections", ctaTo = "/catalog" }) {
  return (
    <div className="card" style={{ padding: 48, textAlign: "center" }}>
      <h3>{title}</h3>
      {description && (
        <p style={{ color: "var(--ink-muted)", margin: "10px 0 20px" }}>{description}</p>
      )}
      <Link to={ctaTo} className="btn btn-primary">
        {ctaLabel}
      </Link>
    </div>
  );
}
