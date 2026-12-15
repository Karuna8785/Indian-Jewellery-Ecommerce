const API_BASE = import.meta.env.VITE_API_URL || "";

export function getStoredToken() {
  return localStorage.getItem("jewelkart_token");
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem("jewelkart_token", token);
  } else {
    localStorage.removeItem("jewelkart_token");
  }
}

export async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.detail || "Something went wrong");
  }
  return data;
}
