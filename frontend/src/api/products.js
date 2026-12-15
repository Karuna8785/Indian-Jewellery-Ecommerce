import { apiRequest } from "./client";

export const productsApi = {
  listCategories: () => apiRequest("/api/categories"),
  listProducts: (params = {}) => {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, val]) => {
      if (val !== undefined && val !== null && val !== "") {
        searchParams.set(key, String(val));
      }
    });
    const qs = searchParams.toString();
    return apiRequest(`/api/products${qs ? `?${qs}` : ""}`);
  },
  getProduct: (id) => apiRequest(`/api/products/${id}`),
  getReviews: (id) => apiRequest(`/api/products/${id}/reviews`),
  addReview: (id, payload) =>
    apiRequest(`/api/products/${id}/reviews`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
