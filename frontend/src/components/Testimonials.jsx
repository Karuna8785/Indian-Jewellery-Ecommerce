import { Star } from "lucide-react";

const STORIES = [
  {
    name: "Priya Deshmukh",
    city: "Pune",
    quote:
      "My Rani Aarya Kundan set arrived in velvet heirloom boxes with BIS certification. It stole the show at my sangeet!",
  },
  {
    name: "Kavya Subramanian",
    city: "Chennai",
    quote:
      "The 22K Kasu Mala looks straight out of a royal treasury. Transparent pricing and insured delivery within 4 days.",
  },
  {
    name: "Rhea Malhotra",
    city: "New Delhi",
    quote:
      "Ordered the Jaipur Oxidised Jhumkas and IGI Diamond Studs—both exceeded expectations in finish and comfort.",
  },
];

export default function Testimonials() {
  return (
    <section className="section" style={{ background: "var(--cream-soft)" }}>
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">Loved Across India</span>
          <h2 className="section-title">Stories from Our Patrons</h2>
          <div className="ornament-divider">✦</div>
        </div>

        <div className="grid-3">
          {STORIES.map((s) => (
            <div key={s.name} className="card testimonial-card">
              <div className="stars-row">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} size={15} fill="var(--gold)" color="var(--gold)" />
                ))}
              </div>
              <p className="testimonial-quote">“{s.quote}”</p>
              <div className="testimonial-author">
                <strong>{s.name}</strong>
                <span>{s.city}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
