import { useNavigate } from "react-router-dom";
import PropertyForm from "../propertyForm/PropertyForm";
import { apiRequest } from "../../utils/api";

export default function AddProperty() {
  const navigate = useNavigate();
  return (
    <div className="form-page">
      <p className="form-eyebrow">Listings</p>
      <h1 className="form-heading">Add property</h1>
      <p className="form-hint mb-8">Fill in the details below to list a new property.</p>
      <PropertyForm
        submitLabel="Create property"
        onSubmit={async (data) => {
          await apiRequest("/admin/properties", {
            method: "POST",
            body: { ...data, images: data.image ? [data.image] : [] },
          });
          navigate("/admin/my-listings");
        }}
      />
    </div>
  );
}
