import { useState } from "react";
import Pagination from "../../components/Pagination";
import { apiRequest } from "../../utils/api";
import { useApi } from "../../utils/useApi";

const statuses = { pending: "Pending", read: "Read", resolved: "Resolved" };

function Enquiry({ enquiry }) {
  const [status, setStatus] = useState(enquiry.status);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function updateStatus(event) {
    const nextStatus = event.target.value;
    setPending(true);
    setError("");
    try {
      const { data } = await apiRequest(`/enquiries/${enquiry.id}/status`, {
        method: "PATCH", body: { status: nextStatus },
      });
      setStatus(data.status);
    } catch (error) {
      setError(error.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <li className="property-panel p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold">{enquiry.propertyTitle}</h2>
          <p className="property-muted text-sm">{new Date(enquiry.createdAt).toLocaleString()}</p>
        </div>
        <div className="text-sm">
          <label htmlFor={`status-${enquiry.id}`}>Status</label>
          <select id={`status-${enquiry.id}`} className="property-input mt-1" value={status} onChange={updateStatus} disabled={pending}>
            {Object.entries(statuses).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
      </div>
      <p className="mt-4 font-semibold break-words">{enquiry.fullName}</p>
      <p className="property-muted text-sm break-words">{enquiry.email} · {enquiry.phone}</p>
      <p className="mt-3 whitespace-pre-wrap break-words">{enquiry.message}</p>
      {error && <p className="property-error mt-3" role="alert">{error}</p>}
    </li>
  );
}

export default function Enquiries({ user }) {
  const [page, setPage] = useState(1);
  const all = user.role === "admin";
  const { value, loading, error, reload } = useApi(`/enquiries${all ? "/all" : ""}?page=${page}`);
  return (
    <main className="property-theme property-page">
      <div className="mx-auto max-w-4xl">
        <h1 className="property-heading mb-6">{all ? "All Enquiries" : "Property Enquiries"}</h1>
        {loading && <p role="status">Loading enquiries…</p>}
        {error && (
          <div role="alert">
            <p className="property-error">{error.message}</p>
            <button className="property-button mt-3" onClick={reload}>Try again</button>
          </div>
        )}
        {value?.data.length === 0 && <p className="property-panel p-5">There are no enquiries on this page.</p>}
        <ul className="grid gap-4">
          {value?.data.map(enquiry => <Enquiry key={enquiry.id} enquiry={enquiry} />)}
        </ul>
        <Pagination pagination={value?.pagination} onPageChange={setPage} />
      </div>
    </main>
  );
}
