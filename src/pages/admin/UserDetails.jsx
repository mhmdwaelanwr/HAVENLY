import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiRequest } from "../../utils/api";
import { useApi } from "../../utils/useApi";

export default function UserDetails({ currentUser }) {
  const { id } = useParams();
  const path = `/admin/users/${encodeURIComponent(id)}`;
  const { value, loading, error, reload } = useApi(path);
  const [updating, setUpdating] = useState(false);
  const [updateError, setUpdateError] = useState("");
  const user = value?.data;

  async function toggleStatus() {
    const status = user.status === "suspended" ? "active" : "suspended";
    setUpdating(true);
    setUpdateError("");
    try {
      await apiRequest(`${path}/status`, { method: "PATCH", body: { status } });
      reload();
    } catch (error) {
      setUpdateError(error.message);
    } finally {
      setUpdating(false);
    }
  }

  return (
    <main className="property-theme property-page">
      <div className="mx-auto max-w-xl">
        <Link className="property-link text-sm" to="/admin/users">Back to Users</Link>
        <h1 className="property-heading my-5">{user?.full_name || "User Details"}</h1>
        {loading && <p role="status">Loading user…</p>}
        {(error || updateError) && <p role="alert" className="property-error mb-4">{error?.message || updateError}</p>}
        {user && (
          <section className="property-panel p-5">
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
              <dt className="font-semibold">Email</dt><dd className="break-words">{user.email}</dd>
              <dt className="font-semibold">Phone</dt><dd>{user.phone}</dd>
              <dt className="font-semibold">Role</dt><dd className="capitalize">{user.role}</dd>
              <dt className="font-semibold">Status</dt><dd className="capitalize">{user.status}</dd>
            </dl>
            {user.id !== currentUser.id && (
              <button className="property-button mt-5 disabled:opacity-50" onClick={toggleStatus} disabled={updating}>
                {user.status === "suspended" ? "Reactivate account" : "Suspend account"}
              </button>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
