const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function requestFavorite(path, token, options, fallbackMessage) {
  const headers = { Authorization: `Bearer ${token}` };
  if (options.body) headers["Content-Type"] = "application/json";

  const response = await fetch(`${API_URL}/favorites${path}`, { ...options, headers });
  if (response.status === 204) return;

  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    throw new Error(result?.message || fallbackMessage);
  }
  return result;
}

export async function getFavorites(token, signal) {
  const result = await requestFavorite("", token, { signal }, "Could not load favorites.");
  if (!Array.isArray(result?.data)) throw new Error("Could not load favorites.");

  return result.data.map((property) => ({
    ...property,
    id: property.id ?? property._id,
    image: property.image || property.images?.[0],
  }));
}

export function addFavorite(propertyId, token, signal) {
  return requestFavorite("", token, {
    method: "POST",
    body: JSON.stringify({ propertyId }),
    signal,
  }, "Could not save the property.");
}

export function removeFavorite(propertyId, token, signal) {
  return requestFavorite(`/${encodeURIComponent(propertyId)}`, token, {
    method: "DELETE",
    signal,
  }, "Could not remove the property.");
}
