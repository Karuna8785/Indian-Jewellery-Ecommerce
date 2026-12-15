import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Heart, ShieldCheck, ShoppingBag, Star, Truck } from "lucide-react";
import { productsApi } from "../api/products";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import { discountPercent, formatINR } from "../utils/formatters";
import ReviewSection from "../components/ReviewSection";
import LoadingState from "../components/LoadingState";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([productsApi.getProduct(id), productsApi.getReviews(id)])
      .then(([prod, revs]) => {
        setProduct(prod);
        setReviews(revs);
      })
      .catch(() => navigate("/catalog"))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <LoadingState />;
  if (!product) return null;

  const saved = isWishlisted(product.id);
  const off = discountPercent(product.price, product.original_price);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      showToast("Please sign in to add items to your bag", "error");
      navigate("/login");
      return;
    }
    try {
      await addToCart(product.id, quantity);
      showToast(`Added ${product.name} to your bag`);
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const handleWishlist = async () => {
    if (!isAuthenticated) {
      showToast("Please sign in to save to wishlist", "error");
      navigate("/login");
      return;
    }
    await toggleWishlist(product.id);
    showToast(saved ? "Removed from wishlist" : "Saved to wishlist");
  };

  return (
    <div className="container section" style={{ paddingTop: 36 }}>
      <div className="product-detail-grid">
        <div className="card product-gallery">
          <img src={product.image_url} alt={product.name} />
        </div>

        <div className="product-detail-info">
          <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
            <span className="badge badge-gold">{product.category_name}</span>
            <span className="badge badge-burgundy">{product.material}</span>
            {product.stock > 0 ? (
              <span className="badge badge-success">In Stock ({product.stock} left)</span>
            ) : (
              <span className="badge badge-danger">Out of Stock</span>
            )}
          </div>

          <h1>{product.name}</h1>

          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "10px 0 18px" }}>
            <span className="rating-pill">
              <Star size={14} fill="currentColor" /> {product.rating?.toFixed(1)}
            </span>
            <span style={{ color: "var(--ink-muted)", fontSize: "0.9rem" }}>
              ({reviews.length} customer reviews)
            </span>
          </div>

          <div className="detail-price-box">
            <span className="detail-price">{formatINR(product.price)}</span>
            {product.original_price && (
              <span className="price-old" style={{ fontSize: "1.1rem" }}>
                {formatINR(product.original_price)}
              </span>
            )}
            {off > 0 && <span className="badge badge-success">Save {off}%</span>}
          </div>

          <p style={{ color: "var(--ink-muted)", marginBottom: 20 }}>{product.description}</p>

          <div className="specs-grid card">
            <div>
              <small>Material</small>
              <strong>{product.material}</strong>
            </div>
            <div>
              <small>Purity / Grade</small>
              <strong>{product.purity || "Certified"}</strong>
            </div>
            <div>
              <small>Approx. Weight</small>
              <strong>{product.weight_grams ? `${product.weight_grams} g` : "Standard"}</strong>
            </div>
          </div>

          <div className="detail-actions">
            <input
              type="number"
              min={1}
              max={Math.max(product.stock, 1)}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              className="input"
              style={{ width: 84 }}
            />
            <button
              type="button"
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
            >
              <ShoppingBag size={18} /> Add to Bag
            </button>
            <button type="button" className="btn btn-outline" onClick={handleWishlist}>
              <Heart size={18} fill={saved ? "currentColor" : "none"} /> {saved ? "Saved" : "Wishlist"}
            </button>
          </div>

          <div className="detail-guarantees">
            <span><ShieldCheck size={16} /> BIS Hallmarked &amp; Authenticity Certificate Included</span>
            <span><Truck size={16} /> Free Insured Pan-India Delivery above ₹10,000</span>
          </div>
        </div>
      </div>

      <ReviewSection
        productId={product.id}
        reviews={reviews}
        onReviewAdded={(r) => setReviews((prev) => [r, ...prev])}
      />
    </div>
  );
}
