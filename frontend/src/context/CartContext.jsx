import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { cartApi } from "../api/cartWishlist";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

const EMPTY_CART = {
  items: [],
  subtotal: 0,
  gst_amount: 0,
  shipping_amount: 0,
  total_amount: 0,
  item_count: 0,
};

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState(EMPTY_CART);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [coupon, setCoupon] = useState(null);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(EMPTY_CART);
      return;
    }
    try {
      const data = await cartApi.get();
      setCart(data);
    } catch {
      setCart(EMPTY_CART);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = async (productId, quantity = 1) => {
    const data = await cartApi.addItem(productId, quantity);
    setCart(data);
    setDrawerOpen(true);
    return data;
  };

  const updateQuantity = async (productId, quantity) => {
    const data = await cartApi.updateItem(productId, quantity);
    setCart(data);
  };

  const removeFromCart = async (productId) => {
    const data = await cartApi.removeItem(productId);
    setCart(data);
  };

  const clearCart = async () => {
    const data = await cartApi.clear();
    setCart(data);
    setCoupon(null);
  };

  const applyCoupon = async (code) => {
    const res = await cartApi.validateCoupon(code, cart.subtotal);
    if (res.valid) {
      setCoupon(res);
    }
    return res;
  };

  const removeCoupon = () => setCoupon(null);

  return (
    <CartContext.Provider
      value={{
        cart,
        drawerOpen,
        setDrawerOpen,
        coupon,
        refreshCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
