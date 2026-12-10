import { Link, useNavigate, useParams } from "react-router-dom";
import PropertyForm from "../propertyForm/PropertyForm";
import { useAuth } from "../../hooks/useAuth";
import { apiRequest } from "../../utils/api";
import { useApi } from "../../utils/useApi";

export default function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const path = `/admin/properties/${encodeURIComponent(id)}`;
  const { value, loading, error } = useApi(path);
  const property = value?.data;

  if (loading || error || property?.owner !== user.id) {
    return (
      <div className="form-page">
        <h1 className="form-heading">Edit property</h1>
        {loading && <p role="status">Loading property…</p>}
        {!loading && <p role="alert">{error?.message || "Only the listing owner can edit this property."}</p>}
        <Link to="/admin/my-listings" className="property-link">Back to listings</Link>
      </div>
    );
  }

  return (
    <div className="form-page">
      <p className="form-eyebrow">Listings</p>
      <h1 className="form-heading">Edit property</h1>
      <p className="form-hint mb-8">Update “{property.title}”.</p>
      <PropertyForm
        key={property.id}
        initialValues={{ ...property, status: property.status ?? "Published", description: property.description ?? "" }}
        submitLabel="Save changes"
        onSubmit={async (data) => {
          const body = { ...data };
          if (data.image !== property.image) {
            body.images = [...new Set([data.image, ...(property.images ?? []).filter(image => image !== property.image)].filter(Boolean))];
          }
          await apiRequest(path, { method: "PATCH", body });
          navigate("/admin/my-listings");
        }}
      />
    </div>
  );
}
