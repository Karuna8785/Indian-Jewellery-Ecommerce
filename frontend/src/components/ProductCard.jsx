import { Link, useNavigate } from "react-router-dom";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import { discountPercent, formatINR } from "../utils/formatters";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const saved = isWishlisted(product.id);
  const off = discountPercent(product.price, product.original_price);

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      showToast("Please sign in to add jewellery to your bag", "error");
      navigate("/login");
      return;
    }
    try {
      await addToCart(product.id, 1);
      showToast(`Added ${product.name} to your bag`);
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      showToast("Please sign in to save favourites", "error");
      navigate("/login");
      return;
    }
    try {
      await toggleWishlist(product.id);
      showToast(saved ? "Removed from wishlist" : "Saved to wishlist");
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  return (
    <article className="product-card card">
      <Link to={`/product/${product.id}`} className="product-img-wrap">
        <img src={product.image_url} alt={product.name} />
        <div className="product-badges">
          <span className="badge badge-gold">{product.material}</span>
          {off > 0 && <span className="badge badge-burgundy">{off}% OFF</span>}
        </div>
        <button
          type="button"
          className={`wish-btn ${saved ? "active" : ""}`}
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
        >
          <Heart size={16} fill={saved ? "currentColor" : "none"} />
        </button>
      </Link>

      <div className="product-info">
        <div className="product-meta">
          <span>{product.category_name || product.material}</span>
          <span className="rating-pill">
            <Star size={12} fill="currentColor" /> {product.rating?.toFixed(1)}
          </span>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="product-title">{product.name}</h3>
        </Link>

        {product.purity && <p className="product-purity">{product.purity}</p>}

        <div className="product-price-row">
          <div>
            <span className="price-now">{formatINR(product.price)}</span>
            {product.original_price && (
              <span className="price-old">{formatINR(product.original_price)}</span>
            )}
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
          >
            <ShoppingBag size={14} /> {product.stock > 0 ? "Add" : "Sold Out"}
          </button>
        </div>
      </div>
    </article>
  );
}
