import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import PropertyImage from "../../components/PropertyImage";
import { formatPrice } from "../../data/properties";
import { apiRequest } from "../../utils/api";
import { useApi } from "../../utils/useApi";

const fields = [
  { name: "fullName", label: "Full Name", type: "text", autoComplete: "name", maxLength: 120 },
  { name: "email", label: "Email", type: "email", autoComplete: "email", maxLength: 254 },
  { name: "phone", label: "Phone Number", type: "tel", autoComplete: "tel", maxLength: 40 },
  { name: "message", label: "Message", maxLength: 2000 },
];

const emptyForm = { fullName: "", email: "", phone: "", message: "" };

function EnquiryForm({ propertyId }) {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: "" }));
    setSubmitted(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(false);
    setSubmitError("");
    const nextErrors = {};

    fields.forEach(({ name, label }) => {
      if (!values[name].trim()) nextErrors[name] = `${label} is required.`;
    });
    if (!nextErrors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Enter a valid email address, such as name@example.com.";
    }

    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      event.currentTarget.elements.namedItem(firstError).focus();
      return;
    }

    setSending(true);
    try {
      await apiRequest("/enquiries", { method: "POST", token: null, body: { ...values, propertyId } });
      setValues(emptyForm);
      setSubmitted(true);
    } catch (error) {
      const retry = Number(error.retryAfter);
      setSubmitError(error.status === 429 && retry > 0 ? `Too many requests. Try again in ${retry} seconds.` : error.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="property-panel p-5 sm:p-7" onSubmit={handleSubmit} noValidate>
      <h2 className="text-xl font-semibold">Your enquiry</h2>
      <p className="property-muted mt-2 mb-6 text-sm">Send a message to the listing owner. All fields are required.</p>

      <fieldset className="space-y-4" disabled={sending}>
        {fields.map(({ name, label, type, autoComplete, maxLength }) => {
          const inputId = `enquiry-${name}`;
          const errorId = `${inputId}-error`;
          const inputProps = {
            id: inputId,
            name,
            value: values[name],
            onChange: handleChange,
            required: true,
            maxLength,
            "aria-invalid": Boolean(errors[name]),
            "aria-describedby": errors[name] ? errorId : undefined,
            className: "property-input",
          };

          return (
            <div key={name}>
              <label htmlFor={inputId} className="mb-1.5 block text-sm font-semibold">{label}</label>
              {name === "message" ? (
                <textarea {...inputProps} rows={4} />
              ) : (
                <input {...inputProps} type={type} autoComplete={autoComplete} />
              )}
              <div aria-live="polite">
                {errors[name] && <p id={errorId} className="property-error mt-1 text-sm">{errors[name]}</p>}
              </div>
            </div>
          );
        })}
      </fieldset>

      <button type="submit" disabled={sending} className="property-button property-primary mt-5 w-full disabled:opacity-50 sm:w-auto">
        {sending ? "Sending…" : "Send Enquiry"}
      </button>
      {submitError && <p className="property-error mt-4 text-sm" role="alert">{submitError}</p>}
      <div role="status">
        {submitted && <p className="property-success mt-4 rounded-lg px-4 py-3 text-sm">Your enquiry was sent to the listing owner.</p>}
      </div>
    </form>
  );
}

export default function ContactAgent() {
  const { id } = useParams();
  const { value, loading, error } = useApi(`/properties/${encodeURIComponent(id)}`, null);
  const property = value?.data;
  const notFound = error?.status === 404 || error?.status === 400;
  const agent = property?.agent;

  return (
    <main className="property-theme property-page">
      <div className="mx-auto max-w-5xl">
        <Link to={property ? `/properties/${property.id}` : "/properties"} className="property-link text-sm">
          {property ? "Back to Property Details" : "Back to Properties"}
        </Link>
        {loading && <p className="mt-4" role="status">Loading property…</p>}
        {error && !notFound && <p className="property-error mt-4" role="alert">{error.message}</p>}
        {!loading && (!error || notFound) && (
          <h1 className="property-heading mt-4 mb-6">{property ? "Contact Agent" : "Property not found"}</h1>
        )}
        {property && (
          <div className="grid items-start gap-6 md:grid-cols-[1fr_1.5fr]">
            <aside className="property-panel overflow-hidden" aria-label="Property and agent information">
              <PropertyImage src={property.image} type={property.type} alt={property.title} className="h-44 w-full object-cover" />
              <div className="p-5">
                <h2 className="text-lg font-semibold">{property.title}</h2>
                <p className="property-muted mt-1 text-sm">{property.location}</p>
                <p className="mt-2 font-bold">{formatPrice(property.price)}</p>
                <div className="property-divider mt-4 pt-4">
                  <h3 className="font-semibold">Agent details</h3>
                  {agent?.name || agent?.email || agent?.phone ? (
                    <div className="property-muted mt-1 space-y-1 text-sm break-words">
                      {agent.name && <p>{agent.name}</p>}
                      {agent.email && <p>{agent.email}</p>}
                      {agent.phone && <p>{agent.phone}</p>}
                    </div>
                  ) : (
                    <p className="property-muted mt-1 text-sm">Agent details are unavailable for this listing.</p>
                  )}
                </div>
              </div>
            </aside>
            <EnquiryForm key={property.id} propertyId={property.id} />
          </div>
        )}
      </div>
    </main>
  );
}
