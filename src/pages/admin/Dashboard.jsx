import { Link } from "react-router-dom";
import { FiHome, FiDollarSign, FiStar, FiTrendingUp, FiPlus, FiEdit2, FiUsers, FiMail } from "react-icons/fi";
import { formatPrice } from "../../data/properties";
import PropertyImage from "../../components/PropertyImage";
import { useApi } from "../../utils/useApi";

function StatCard({ icon, label, value, hint }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{label}</p>
        <span className="text-slate-400" aria-hidden="true">{icon}</span>
      </div>
      <p className="mt-3 text-2xl font-semibold text-slate-900">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

function Breakdown({ title, rows, total }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5">
      <h2 className="text-base font-semibold text-slate-900">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">No listings yet.</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {rows.map(({ label, count }) => (
            <li key={label}>
              <div className="flex justify-between text-sm">
                <span className="text-slate-700">{label}</span>
                <span className="text-slate-500">{count}</span>
              </div>
              <div
                className="mt-1 h-2 rounded-full bg-slate-100"
                role="progressbar"
                aria-label={`${label}: ${count} of ${total}`}
                aria-valuenow={count}
                aria-valuemin={0}
                aria-valuemax={total}
              >
                <div
                  className="h-2 rounded-full bg-slate-800"
                  style={{ width: `${(count / total) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

const Dashboard = ({ user }) => {
  const { value, loading, error, reload } = useApi("/admin/dashboard");
  if (loading) return <p role="status">Loading statistics…</p>;
  if (error) return (
    <div role="alert">
      <p className="property-error">{error.message}</p>
      <button className="property-button mt-3" onClick={reload}>Try again</button>
    </div>
  );
  const stats = value.data;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500">A summary of the listings on Havenly.</p>
        </div>
        <Link
          to="/admin/add-property"
          className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <FiPlus aria-hidden="true" /> Add property
        </Link>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<FiHome />} label="Total listings" value={stats.listings} hint={`${stats.publishedListings} published · ${stats.draftListings} drafts`} />
        <StatCard
          icon={<FiDollarSign />}
          label="Portfolio value"
          value={formatPrice(stats.totalValue)}
        />
        <StatCard
          icon={<FiTrendingUp />}
          label="Average price"
          value={formatPrice(stats.averagePrice)}
        />
        <StatCard
          icon={<FiStar />}
          label="Featured"
          value={stats.featured}
          hint={`${stats.listings - stats.featured} not featured`}
        />
        <StatCard icon={<FiUsers />} label="Users" value={stats.users} hint={`${stats.activeUsers} active · ${stats.suspendedUsers} suspended`} />
        <StatCard icon={<FiMail />} label="Enquiries" value={stats.enquiries} hint={`${stats.pendingEnquiries} pending`} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Breakdown title="By property type" rows={stats.byType} total={stats.listings} />
        <Breakdown title="By city" rows={stats.byCity} total={stats.listings} />
        <Breakdown title="Sale or rent" rows={stats.byPurpose} total={stats.listings} />
      </div>

      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between p-5">
          <h2 className="text-base font-semibold text-slate-900">Latest listings</h2>
          <Link to="/admin/my-listings" className="text-sm text-slate-600 underline hover:text-slate-900">
            My listings
          </Link>
        </div>

        {stats.latest.length === 0 ? (
          <p className="px-5 pb-5 text-sm text-slate-500">
            No listings yet. Add your first property to see it here.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-y border-slate-200 bg-slate-50 text-slate-500">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">Property</th>
                  <th scope="col" className="px-5 py-3 font-medium">Location</th>
                  <th scope="col" className="px-5 py-3 font-medium">Type</th>
                  <th scope="col" className="px-5 py-3 font-medium">Price</th>
                  <th scope="col" className="px-5 py-3 font-medium"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {stats.latest.map((property) => (
                  <tr key={property.id}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <PropertyImage
                          src={property.image}
                          type={property.type}
                          alt=""
                          className="h-10 w-14 rounded object-cover bg-slate-100"
                          loading="lazy"
                        />
                        {property.status === "Published" ? (
                          <Link to={`/properties/${property.id}`} className="font-medium text-slate-900 hover:underline">{property.title}</Link>
                        ) : <span className="font-medium">{property.title} · {property.deletionPending ? "Deleting" : "Draft"}</span>}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-slate-600">{property.location}</td>
                    <td className="px-5 py-3 text-slate-600">{property.type}</td>
                    <td className="px-5 py-3 text-slate-900">{formatPrice(Number(property.price) || 0)}</td>
                    <td className="px-5 py-3 text-right">
                      {property.owner === user.id && !property.deletionPending && <Link
                        to={`/admin/edit-property/${property.id}`}
                        className="inline-flex items-center gap-1 text-slate-600 hover:text-slate-900"
                      >
                        <FiEdit2 aria-hidden="true" /> Edit
                      </Link>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
