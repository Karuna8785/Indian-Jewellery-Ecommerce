import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4 style={{ fontSize: "1.4rem", marginBottom: 10 }}>JewelKart</h4>
            <p style={{ fontSize: "0.9rem", opacity: 0.85, maxWidth: 340 }}>
              Celebrating centuries of Indian goldsmithing, Kundan jadau, and certified diamond
              artistry. Every ornament is BIS Hallmarked and insured to your doorstep.
            </p>
          </div>

          <div>
            <h4>Collections</h4>
            <ul>
              <li><Link to="/catalog?category=gold-jewellery">Gold Jewellery</Link></li>
              <li><Link to="/catalog?category=silver-jewellery">Silver Jewellery</Link></li>
              <li><Link to="/catalog?category=diamond-jewellery">Diamond Jewellery</Link></li>
              <li><Link to="/catalog?category=bridal-jewellery">Bridal Jewellery</Link></li>
            </ul>
          </div>

          <div>
            <h4>Categories</h4>
            <ul>
              <li><Link to="/catalog?category=earrings">Earrings &amp; Jhumkas</Link></li>
              <li><Link to="/catalog?category=necklaces">Necklaces &amp; Chokers</Link></li>
              <li><Link to="/catalog?category=bangles">Bangles &amp; Kadas</Link></li>
              <li><Link to="/catalog?category=rings">Rings &amp; Solitaires</Link></li>
            </ul>
          </div>

          <div>
            <h4>Customer Care</h4>
            <ul>
              <li><Link to="/track-order">Track Your Order</Link></li>
              <li><Link to="/cart">Shopping Bag</Link></li>
              <li><Link to="/wishlist">Saved Wishlist</Link></li>
              <li><span>Support: care@jewelkart.in</span></li>
              <li><span>Johari Bazaar, Jaipur, India</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} JewelKart Traditional Indian Jewellery Store. All rights reserved.</span>
          <span>BIS 916 Hallmarked • IGI Certified • Razorpay Secured</span>
        </div>
      </div>
    </footer>
  );
}
