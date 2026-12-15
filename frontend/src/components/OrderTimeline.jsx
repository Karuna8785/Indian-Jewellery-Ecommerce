import { CheckCircle2, Circle, XCircle } from "lucide-react";

const STEPS = ["Placed", "Confirmed", "Crafting", "Shipped", "Delivered"];

export default function OrderTimeline({ status }) {
  if (status === "Cancelled") {
    return (
      <div className="card" style={{ padding: 20, borderColor: "var(--danger)", background: "#fdecec" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--danger)", fontWeight: 700 }}>
          <XCircle size={22} /> Order Cancelled
        </div>
      </div>
    );
  }

  const activeIdx = Math.max(STEPS.indexOf(status), 0);

  return (
    <div className="order-timeline card">
      {STEPS.map((step, idx) => {
        const done = idx <= activeIdx;
        return (
          <div key={step} className={`timeline-step ${done ? "done" : ""}`}>
            <div className="timeline-icon">
              {done ? <CheckCircle2 size={22} /> : <Circle size={22} />}
            </div>
            <span>{step}</span>
          </div>
        );
      })}
    </div>
  );
}
