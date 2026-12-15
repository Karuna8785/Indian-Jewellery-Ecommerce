import { Award, RefreshCw, ShieldCheck, Truck } from "lucide-react";

const PILLARS = [
  { icon: Award, title: "BIS 916 Hallmarked", desc: "100% certified purity on all gold & silver" },
  { icon: ShieldCheck, title: "IGI Certified Diamonds", desc: "Conflict-free natural diamonds with lab reports" },
  { icon: Truck, title: "Insured Delivery", desc: "Tamper-proof, fully insured pan-India shipping" },
  { icon: RefreshCw, title: "15-Day Easy Returns", desc: "Hassle-free exchanges and lifetime buyback" },
];

export default function TrustStrip() {
  return (
    <section className="trust-strip">
      <div className="container grid-4">
        {PILLARS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="trust-item">
              <div className="trust-icon">
                <Icon size={22} />
              </div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
