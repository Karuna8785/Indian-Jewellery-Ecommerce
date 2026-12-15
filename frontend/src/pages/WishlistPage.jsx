import { Link } from "react-router-dom";
import { ShoppingBag, Trash2 } from "lucide-react";
import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatINR } from "../utils/formatters";

export default function WishlistPage() {
  const { items, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const moveToCart = async (productId, name) => {
    await addToCart(productId, 1);
    await toggleWishlist(productId);
    showToast(`Moved ${name} to your bag`);
  };

  return (
    <div className="container section" style={{ paddingTop: 36 }}>
      <h1 style={{ marginBottom: 24 }}>Saved Wishlist ({items.length})</h1>

      {items.length === 0 ? (
        <div className="card" style={{ padding: 48, textAlign: "center" }}>
          <h3>Your wishlist is empty</h3>
          <p style={{ color: "var(--ink-muted)", margin: "10px 0 20px" }}>
            Tap the heart icon on any jewellery piece to save it for later.
          </p>
          <Link to="/catalog" className="btn btn-primary">
            Discover Jewellery
          </Link>
        </div>
      ) : (
        <div className="grid-4">
          {items.map(({ product }) => (
            <div key={product.id} className="card product-card">
              <Link to={`/product/${product.id}`} className="product-img-wrap">
                <img src={product.image_url} alt={product.name} />
              </Link>
              <div className="product-info">
                <h3 className="product-title">{product.name}</h3>
                <p className="price-now" style={{ marginBottom: 12 }}>{formatINR(product.price)}</p>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => moveToCart(product.id, product.name)}
                  >
                    <ShoppingBag size={14} /> Move to Bag
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
