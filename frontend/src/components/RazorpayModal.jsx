import { ShieldCheck, X } from "lucide-react";
import { formatINR } from "../utils/formatters";

export default function RazorpayModal({
  checkoutData,
  onSuccess,
  onClose,
}) {
  if (!checkoutData) return null;

  const { order, razorpay_order_id, demo_mode } = checkoutData;

  const handleSimulatedPay = () => {
    onSuccess({
      order_number: order.order_number,
      razorpay_order_id: razorpay_order_id,
      razorpay_payment_id: `pay_demo_${Date.now()}`,
      razorpay_signature: "demo_verified_signature",
    });
  };

  return (
    <div className="drawer-backdrop" style={{ justifyContent: "center", alignItems: "center" }}>
      <div className="card" style={{ width: "min(440px, 92vw)", padding: 28, position: "relative" }}>
        <button
          type="button"
          onClick={onClose}
          style={{ position: "absolute", top: 14, right: 14, background: "none", border: "none" }}
          aria-label="Close payment modal"
        >
          <X size={20} />
        </button>

        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <div className="brand-emblem" style={{ margin: "0 auto 10px" }}>J</div>
          <h3>Razorpay Secure Checkout</h3>
          <p style={{ fontSize: "0.86rem", color: "var(--ink-muted)" }}>
            Order #{order.order_number} • {demo_mode ? "Test / Sandbox Mode" : "Live"}
          </p>
        </div>

        <div className="card" style={{ padding: 14, background: "var(--cream-soft)", marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "1.1rem" }}>
            <span>Payable Amount</span>
            <span style={{ color: "var(--burgundy)" }}>{formatINR(order.total_amount)}</span>
          </div>
        </div>

        <button type="button" className="btn btn-gold" style={{ width: "100%" }} onClick={handleSimulatedPay}>
          <ShieldCheck size={18} /> Pay {formatINR(order.total_amount)} via UPI / Card
        </button>
        <p style={{ textAlign: "center", fontSize: "0.75rem", color: "var(--ink-muted)", marginTop: 12 }}>
          256-bit SSL Encrypted • Powered by Razorpay
        </p>
      </div>
    </div>
  );
}
