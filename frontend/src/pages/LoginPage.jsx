import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const user = await login(email, password);
      showToast(`Welcome back, ${user.full_name}!`);
      navigate(user.role === "admin" ? "/admin" : "/");
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (demoEmail, demoPass) => {
    setEmail(demoEmail);
    setPassword(demoPass);
  };

  return (
    <div className="container section" style={{ maxWidth: 480 }}>
      <div className="card" style={{ padding: 32 }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <span className="section-kicker">Welcome Back</span>
          <h2>Sign In to JewelKart</h2>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
          <div>
            <label>Email Address</label>
            <input
              type="email"
              className="input"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              className="input"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="demo-box">
          <small>Quick Demo Accounts:</small>
          <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => fillDemo("ananya@jewelkart.in", "Customer@123")}
            >
              Customer Demo
            </button>
            <button
              type="button"
              className="btn btn-gold btn-sm"
              onClick={() => fillDemo("admin@jewelkart.in", "Admin@123")}
            >
              Admin Demo
            </button>
          </div>
        </div>

        <p style={{ textAlign: "center", marginTop: 18, fontSize: "0.9rem" }}>
          New to JewelKart?{" "}
          <Link to="/register" style={{ color: "var(--burgundy)", fontWeight: 700 }}>
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  );
}
