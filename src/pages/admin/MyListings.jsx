
import { useState } from "react";
import { Link } from "react-router-dom";
import { FiPlus } from "react-icons/fi";
import { formatPrice } from "../../data/properties";
import Pagination from "../../components/Pagination";
import PropertyImage from "../../components/PropertyImage";
import { apiRequest } from "../../utils/api";
import { useApi } from "../../utils/useApi";

export default function MyListings() {
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const { value, loading, error, reload } = useApi(`/properties/mine?page=${page}`);
  const properties = value?.data ?? [];

  async function remove(property) {
    if (!window.confirm(`Delete "${property.title}"?`)) return;
    setDeleting(true);
    setDeleteError("");
    try {
      await apiRequest(`/admin/properties/${property.id}`, { method: "DELETE" });
      if (properties.length === 1 && page > 1) setPage(page - 1);
      else reload();
    } catch (error) {
      setDeleteError(error.message);
      if (error.status === 502) reload();
    } finally {
      setDeleting(false);
    }
  }

  return (
    <main className="min-h-screen bg-(color:--havenly-bg) text-(color:--havenly-text)">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-8 md:pt-14 lg:px-12">
        <section>
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-(color:--havenly-muted)">
            Account <span className="mx-2">/</span> My listings
          </p>

          <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-['Playfair_Display',Georgia,serif] text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Manage your properties.
              </h1>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-(color:--havenly-muted)">
                Update availability, edit listings and keep your property
                information current.
              </p>
            </div>

            <Link
              to="/admin/add-property"
              className="inline-flex items-center justify-center gap-2 self-start bg-(color:--havenly-accent) px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-(color:--havenly-accent-contrast) transition-opacity duration-300 hover:opacity-90 md:self-auto"
            >
              <FiPlus className="text-base" />
              Add property
            </Link>
          </div>
        </section>

        {loading && <p className="mt-5" role="status">Loading your listings…</p>}
        {(error || deleteError) && <p className="property-error mt-5" role="alert">{error?.message || deleteError}</p>}
        {value && <section className="mt-10 grid grid-cols-2 gap-y-8 border border-(color:--havenly-border) bg-(color:--havenly-paper) py-6 md:grid-cols-3 md:gap-y-0">
          <div className="px-6">
            <p className="font-['Playfair_Display',Georgia,serif] text-3xl font-bold">
              {value.pagination.totalProperties}
            </p>
            <p className="mt-2 text-xs text-(color:--havenly-muted)">
              Total properties
            </p>
          </div>

          <div className="px-6 md:border-l md:border-(color:--havenly-border)">
            <p className="font-['Playfair_Display',Georgia,serif] text-3xl font-bold">
              {value.summary.published}
            </p>
            <p className="mt-2 text-xs text-(color:--havenly-muted)">
              Published
            </p>
          </div>

          <div className="px-6 md:border-l md:border-(color:--havenly-border)">
            <p className="font-['Playfair_Display',Georgia,serif] text-3xl font-bold">
              {value.summary.drafts}
            </p>
            <p className="mt-2 text-xs text-(color:--havenly-muted)">Draft</p>
          </div>

        </section>}

        {value && properties.length === 0 && <p className="mt-5">There are no listings on this page.</p>}
        {properties.length > 0 && <section className="mt-10 overflow-hidden border border-(color:--havenly-border) bg-(color:--havenly-paper)">
          <div className="hidden grid-cols-12 bg-(color:--havenly-soft) px-6 py-4 text-[11px] font-medium uppercase tracking-[0.15em] text-(color:--havenly-muted) md:grid">
            <p className="col-span-5">Property</p>
            <p className="col-span-2">Status</p>
            <p className="col-span-2">Price</p>
            <p className="col-span-3 text-right">Manage</p>
          </div>

          
          <ul className="divide-y divide-(color:--havenly-border)">
            {properties.map((property) => (
              <li
                key={property.id}
                className="grid grid-cols-2 items-center gap-y-3 px-6 py-5 md:grid-cols-12 md:gap-y-0"
              >
               
                <div className="col-span-2 flex items-center gap-4 md:col-span-5">
                  <PropertyImage src={property.image} type={property.type} alt="" className="h-14 w-14 shrink-0 object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      {property.title}
                    </p>
                    <p className="mt-0.5 text-xs text-(color:--havenly-muted)">
                      {property.location}
                    </p>
                  </div>
                </div>

                <p
                  className={
                    property.status === "Published"
                      ? "text-xs md:col-span-2"
                      : "text-xs text-(color:--havenly-muted) md:col-span-2"
                  }
                >
                  {property.deletionPending ? "Deleting" : property.status}
                </p>

                <p className="text-right text-xs font-semibold md:col-span-2 md:text-left">
                  {formatPrice(property.price)}
                </p>

                <div className="col-span-2 flex items-center gap-3 text-xs md:col-span-3 md:justify-end">
                  {!property.deletionPending && <Link
                    to={`/admin/edit-property/${property.id}`}
                    className="font-medium text-(color:--havenly-accent) transition-opacity hover:opacity-70"
                  >
                    Edit
                  </Link>}
                  {property.status === "Published" && <Link
                    to={`/properties/${property.id}`}
                    className="font-medium text-(color:--havenly-text) transition-colors hover:text-(color:--havenly-accent)"
                  >
                    View
                  </Link>}
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => remove(property)}
                    className="cursor-pointer font-medium text-(color:--havenly-muted) transition-colors hover:text-red-500"
                  >
                    {property.deletionPending ? "Retry deletion" : "Delete"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>}

        <Pagination pagination={deleting ? null : value?.pagination} onPageChange={setPage} />
      </div>
    </main>
  );
}
