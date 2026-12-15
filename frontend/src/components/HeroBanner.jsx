import { Link } from "react-router-dom";
import { Sparkles, ArrowRight } from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="hero-banner">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="hero-pill">
            <Sparkles size={14} /> Royal Heritage Collection 2026
          </span>
          <h1>
            Timeless Indian Craftsmanship in <span>Gold, Kundan &amp; Diamond</span>
          </h1>
          <p>
            Discover heirloom-grade 22K BIS Hallmarked gold, Jaipur Kundan bridal suites,
            925 oxidised silver jhumkas, and IGI-certified solitaires handcrafted by master karigars.
          </p>
          <div className="hero-actions">
            <Link to="/catalog" className="btn btn-gold">
              Explore Collections <ArrowRight size={17} />
            </Link>
            <Link to="/catalog?category=bridal-jewellery" className="btn btn-outline hero-outline-btn">
              Shop Bridal Trousseau
            </Link>
          </div>
          <div className="hero-metrics">
            <div>
              <strong>100%</strong>
              <span>BIS 916 Hallmarked</span>
            </div>
            <div>
              <strong>20+</strong>
              <span>Master Artistry Designs</span>
            </div>
            <div>
              <strong>15-Day</strong>
              <span>Insured Easy Returns</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-frame">
            <img src="/assets/prod-bridal-kundan.svg" alt="Rani Aarya Royal Kundan Bridal Set" />
            <div className="hero-floating-tag">
              <small>Bridal Signature</small>
              <strong>Rani Aarya Kundan Set</strong>
              <span>₹1,24,999</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
