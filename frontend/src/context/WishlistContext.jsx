import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { wishlistApi } from "../api/cartWishlist";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);

  const refreshWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setItems([]);
      return;
    }
    try {
      const data = await wishlistApi.get();
      setItems(data);
    } catch {
      setItems([]);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshWishlist();
  }, [refreshWishlist]);

  const toggleWishlist = async (productId) => {
    const updated = await wishlistApi.toggle(productId);
    setItems(updated);
    return updated;
  };

  const isWishlisted = (productId) => items.some((i) => i.product_id === productId);

  return (
    <WishlistContext.Provider
      value={{ items, refreshWishlist, toggleWishlist, isWishlisted }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
