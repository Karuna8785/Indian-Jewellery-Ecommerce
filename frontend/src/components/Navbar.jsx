import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Heart, Search, ShieldCheck, ShoppingBag, User, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function Navbar() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { cart, setDrawerOpen } = useCart();
  const { items: wishlistItems } = useWishlist();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = search.trim();
    navigate(q ? `/catalog?search=${encodeURIComponent(q)}` : "/catalog");
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-logo">
          <div className="brand-emblem">J</div>
          <div className="brand-text">
            <span className="brand-name">JewelKart</span>
            <span className="brand-tagline">Heritage &amp; Craft</span>
          </div>
        </Link>

        <form className="nav-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search Kundan, Jhumkas, 22K Gold, Solitaires..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search jewellery"
          />
          <button type="submit" aria-label="Submit search">
            <Search size={17} />
          </button>
        </form>

        <nav className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/catalog">Collections</NavLink>
          <NavLink to="/catalog?category=bridal-jewellery">Bridal</NavLink>
          <NavLink to="/track-order">Track Order</NavLink>
          {isAdmin && (
            <NavLink to="/admin" style={{ color: "var(--gold-dark)", display: "inline-flex", alignItems: "center", gap: 4 }}>
              <ShieldCheck size={15} /> Admin
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">
          <Link to="/wishlist" className="icon-btn" title="Wishlist" aria-label="Wishlist">
            <Heart size={18} />
            {wishlistItems.length > 0 && <span className="icon-badge">{wishlistItems.length}</span>}
          </Link>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setDrawerOpen(true)}
            title="Shopping Cart"
            aria-label="Shopping Cart"
          >
            <ShoppingBag size={18} />
            {cart.item_count > 0 && <span className="icon-badge">{cart.item_count}</span>}
          </button>

          {isAuthenticated ? (
            <>
              <Link to="/profile" className="btn btn-outline btn-sm" title={user?.full_name}>
                <User size={15} /> {user?.full_name?.split(" ")[0]}
              </Link>
              <button type="button" className="icon-btn" onClick={logout} title="Logout" aria-label="Logout">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
