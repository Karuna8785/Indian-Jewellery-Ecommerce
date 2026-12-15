import { apiRequest } from "./client";

export const ordersApi = {
  checkout: (payload) =>
    apiRequest("/api/orders/checkout", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  verifyPayment: (payload) =>
    apiRequest("/api/orders/verify-payment", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  myOrders: () => apiRequest("/api/orders/my"),
  trackOrder: (orderNumber) => apiRequest(`/api/orders/track/${encodeURIComponent(orderNumber)}`),
};

export const adminApi = {
  getStats: () => apiRequest("/api/admin/stats"),
  createProduct: (payload) =>
    apiRequest("/api/admin/products", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  updateProduct: (id, payload) =>
    apiRequest(`/api/admin/products/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    }),
  deleteProduct: (id) =>
    apiRequest(`/api/admin/products/${id}`, { method: "DELETE" }),
  listOrders: () => apiRequest("/api/admin/orders"),
  updateOrderStatus: (orderId, status) =>
    apiRequest(`/api/admin/orders/${orderId}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
};
