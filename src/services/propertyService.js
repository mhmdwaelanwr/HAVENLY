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

/**
 * Upload one or more property image files to Cloudinary via POST /api/properties/upload.
 */
export async function uploadPropertyImages(files) {
  const formData = new FormData();
  Array.from(files).forEach((file) => formData.append("images", file));

  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/properties/upload`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body: formData,
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || "Failed to upload images");
  }

  return json.data;
}

/**
 * Upload and attach images to an existing property via PATCH /api/properties/:id/images.
 */
export async function updatePropertyImages(id, files) {
  const formData = new FormData();
  Array.from(files).forEach((file) => formData.append("images", file));

  const token = localStorage.getItem("token");
  const res = await fetch(`${API_URL}/properties/${encodeURIComponent(id)}/images`, {
    method: "PATCH",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    body: formData,
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(json.message || "Failed to update property images");
  }

  return json.data;
}
