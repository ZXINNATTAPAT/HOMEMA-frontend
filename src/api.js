import axios from "axios";

export const API_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000";

let csrfToken = "";
let sessionPromise = null;

export function setCsrfToken(token) {
  csrfToken = token || "";
}

export function clearSession() {
  csrfToken = "";
  sessionPromise = null;
  localStorage.removeItem("token");
}

function isMutating(method) {
  return !["GET", "HEAD", "OPTIONS"].includes(String(method || "GET").toUpperCase());
}

export function authHeaders(extra = {}, method = "GET") {
  const headers = { ...extra };
  if (isMutating(method) && csrfToken) {
    headers["X-CSRF-Token"] = csrfToken;
  }
  return headers;
}

export async function apiFetch(path, options = {}) {
  const method = options.method || "GET";
  const headers = authHeaders(options.headers || {}, method);
  return fetch(`${API_URL}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });
}

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const method = config.method || "get";
  config.withCredentials = true;
  if (isMutating(method) && csrfToken) {
    config.headers = config.headers || {};
    config.headers["X-CSRF-Token"] = csrfToken;
  }
  return config;
});

export async function loadSession(force = false) {
  if (!force && sessionPromise) {
    return sessionPromise;
  }

  sessionPromise = apiFetch("/protected")
    .then(async (response) => {
      if (!response.ok) {
        clearSession();
        return null;
      }
      const data = await response.json();
      setCsrfToken(data.csrfToken);
      return data;
    })
    .catch(() => {
      clearSession();
      return null;
    });

  return sessionPromise;
}

export async function logout() {
  try {
    await loadSession();
    await apiFetch("/logout", { method: "POST" });
  } catch (err) {
    // Cookie may already be gone; still drop the in-memory CSRF token.
  }
  clearSession();
}
