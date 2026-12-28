const TOKEN_KEY = "preppilot_token";
const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

let onUnauthorized = null;

export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler;
}

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export async function apiFetch(path, { method = "GET", body = null, isFormData = false } = {}) {
  const headers = {};
  const token = getStoredToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;
  if (!isFormData && body !== null) headers["Content-Type"] = "application/json";
  if (API_BASE.includes("ngrok")) {
    headers["ngrok-skip-browser-warning"] = "true";
  }

  const resp = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body === null ? undefined : isFormData ? body : JSON.stringify(body),
  });

  if (resp.status === 204) return null;

  const contentType = resp.headers.get("content-type") || "";
  if (contentType.includes("audio/") || contentType.includes("application/octet-stream")) {
    if (!resp.ok) throw new Error(`Request failed (${resp.status})`);
    return resp.blob();
  }

  let data = null;
  let rawText = "";
  if (contentType.includes("application/json")) {
    try {
      data = await resp.json();
    } catch {
      data = {};
    }
  } else {
    try {
      rawText = await resp.text();
    } catch {
      rawText = "";
    }
  }

  if (!resp.ok) {
    const isAuthEndpoint = path.startsWith("/api/auth/login") || path.startsWith("/api/auth/signup");
    if (resp.status === 401 && !isAuthEndpoint && token && typeof onUnauthorized === "function") {
      onUnauthorized();
    }

    const detail =
      data?.detail ||
      (rawText && !rawText.trimStart().startsWith("<") ? rawText.trim().slice(0, 200) : "") ||
      `Request failed (${resp.status})`;
    const err = new Error(typeof detail === "string" ? detail : JSON.stringify(detail));
    err.status = resp.status;
    throw err;
  }

  return data ?? {};
}
