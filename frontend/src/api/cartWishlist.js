import { apiRequest } from "./client";

export const cartApi = {
  get: () => apiRequest("/api/cart"),
  addItem: (productId, quantity = 1) =>
    apiRequest("/api/cart/items", {
      method: "POST",
      body: JSON.stringify({ product_id: productId, quantity }),
    }),
  updateItem: (productId, quantity) =>
    apiRequest(`/api/cart/items/${productId}`, {
      method: "PUT",
      body: JSON.stringify({ quantity }),
    }),
  removeItem: (productId) =>
    apiRequest(`/api/cart/items/${productId}`, { method: "DELETE" }),
  clear: () => apiRequest("/api/cart", { method: "DELETE" }),
  validateCoupon: (code, subtotal) =>
    apiRequest("/api/cart/coupon", {
      method: "POST",
      body: JSON.stringify({ code, subtotal }),
    }),
};

export const wishlistApi = {
  get: () => apiRequest("/api/wishlist"),
  toggle: (productId) =>
    apiRequest(`/api/wishlist/${productId}`, { method: "POST" }),
  remove: (productId) =>
    apiRequest(`/api/wishlist/${productId}`, { method: "DELETE" }),
};
