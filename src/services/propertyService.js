const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

/**
 * Fetch published properties from the backend API with optional filters, sorting, and pagination.
 */
export async function getProperties(params = {}, signal) {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      searchParams.set(key, String(value));
    }
  });

  const query = searchParams.toString();
  const url = query ? `${API_URL}/properties?${query}` : `${API_URL}/properties`;

  const res = await fetch(url, { signal });
  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(json.message || "Failed to load properties");
  }

  return {
    data: Array.isArray(json.data) ? json.data : [],
    pagination: json.pagination || null,
  };
}

/**
 * Fetch a single published property by ID. Returns null when not found or invalid ID.
 */
export async function getPropertyById(id, signal) {
  const res = await fetch(`${API_URL}/properties/${encodeURIComponent(id)}`, { signal });

  if (res.status === 400 || res.status === 404) {
    return null;
  }

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(json.message || "Failed to load property details");
  }

  return json.data || null;
}
