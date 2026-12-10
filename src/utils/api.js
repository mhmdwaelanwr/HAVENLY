const apiBase = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

export async function apiRequest(path, { method = "GET", token = localStorage.getItem("token"), body, signal } = {}) {
  const headers = {};
  const multipart = body instanceof FormData;
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined && !multipart) headers["Content-Type"] = "application/json";

  const response = await fetch(`${apiBase}${path}`, {
    method, headers, signal, body: multipart ? body : JSON.stringify(body),
  });
  if (response.status === 204) return null;

  const payload = await response.json().catch(() => null);
  if (!response.ok || payload === null) {
    const error = new Error(payload?.message || `The API request failed (HTTP ${response.status}).`);
    error.status = response.status;
    error.retryAfter = response.headers.get("Retry-After");
    throw error;
  }
  return payload;
}
