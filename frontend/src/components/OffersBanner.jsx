import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function OffersBanner() {
  return (
    <section className="section" style={{ paddingTop: 10 }}>
      <div className="container">
        <div className="offers-banner">
          <div>
            <span className="badge badge-gold" style={{ marginBottom: 12 }}>
              <Sparkles size={13} /> Wedding &amp; Festive Season
            </span>
            <h2>The Royal Bridal Trousseau Event</h2>
            <p>
              Save up to 15% on handcrafted Kundan, Polki, and Temple Bridal sets using code{" "}
              <strong>BRIDAL15</strong> at checkout.
            </p>
          </div>
          <Link to="/catalog?category=bridal-jewellery" className="btn btn-gold">
            Shop Bridal Sets
          </Link>
        </div>
      </div>
    </section>
  );
}
