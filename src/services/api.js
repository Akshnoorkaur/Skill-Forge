export const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  "https://skill-forge-production-181091f8.up.railway.app"
).replace(/\/+$/, "");

export function getAuthToken() {
  try {
    return localStorage.getItem("token") || "";
  } catch {
    return "";
  }
}

export function clearAuthSession() {
  try {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  } catch {
    // ignore storage errors
  }
}

/**
 * Centralized fetch wrapper:
 * - Resolves paths against VITE_API_URL (with Railway fallback)
 * - Automatically attaches Authorization: Bearer <JWT> when available
 * - Clears stale session on 401 for protected routes
 */
export async function apiFetch(path, options = {}) {
  const url = path.startsWith("http")
    ? path
    : `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;

  const token = getAuthToken();
  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const response = await fetch(url, { ...options, headers });

  if (
    response.status === 401 &&
    !path.includes("/api/auth/login") &&
    !path.includes("/api/auth/register")
  ) {
    clearAuthSession();
    if (typeof window !== "undefined" && window.location.pathname !== "/login") {
      window.location.href = "/login";
    }
  }

  return response;
}

export const registerUser = async (userData) => {
  const response = await apiFetch("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(userData),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }
  return data;
};

export const loginUser = async (userData) => {
  const response = await apiFetch("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(userData),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }
  return data;
};
