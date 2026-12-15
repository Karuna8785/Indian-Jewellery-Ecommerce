import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="container section" style={{ textAlign: "center", padding: "88px 20px" }}>
      <span className="section-kicker">404</span>
      <h1 style={{ fontSize: "2.5rem", marginBottom: 12 }}>Treasury Page Not Found</h1>
      <p style={{ color: "var(--ink-muted)", marginBottom: 24 }}>
        The jewellery page you are looking for may have moved or been archived.
      </p>
      <Link to="/" className="btn btn-primary">
        Return to JewelKart Home
      </Link>
    </div>
  );
}
