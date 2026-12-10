import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { authService } from "../../services/authService";
import { ROLES } from "../../utils/roles";

const PHONE_PATTERN = /^\+?\d{10,15}$/;

const ROLE_LABELS = {
  [ROLES.MEMBER]: "Property seeker",
  [ROLES.OWNER]: "Owner / Agent",
  [ROLES.ADMIN]: "Admin",
};

function validate(form) {
  const errors = {};
  if (!form.full_name.trim()) errors.full_name = "Full name is required";
  else if (form.full_name.trim().length < 3)
    errors.full_name = "Name must be at least 3 characters";
  if (!form.phone.trim()) errors.phone = "Phone number is required";
  else if (!PHONE_PATTERN.test(form.phone.trim()))
    errors.phone = "Enter a valid phone number";
  return errors;
}

const inputClass =
  "w-full rounded-lg border border-[var(--havenly-border)] bg-[var(--havenly-paper)] px-3.5 py-3 text-base text-[var(--havenly-text)] focus:outline-none focus:ring-2 focus:ring-[var(--havenly-accent)] aria-invalid:border-[var(--destructive)] disabled:bg-[var(--havenly-soft)] disabled:text-[var(--havenly-muted)]";

const labelClass = "text-sm font-semibold";
const errorClass = "text-sm text-[var(--destructive)]";

const Profile = () => {
  const { user, setUser, logout } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: user?.full_name || "",
    phone: user?.phone || "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);

  const unchanged =
    form.full_name.trim() === (user?.full_name || "") &&
    form.phone.trim() === (user?.phone || "");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setServerError("");
    setSuccess("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSaving(true);
    setServerError("");
    setSuccess("");
    try {
      const updated = await authService.updateProfile({
        full_name: form.full_name.trim(),
        phone: form.phone.trim(),
      });
      setUser(updated);
      setSuccess("Your profile has been updated");
    } catch (err) {
      setServerError(err.message || "Something went wrong, please try again");
    } finally {
      setSaving(false);
    }
  }

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  const initial = (user?.full_name || "?").trim().charAt(0).toUpperCase();

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[var(--havenly-bg)] px-4 py-10 text-[var(--havenly-text)] sm:py-16">
      <section className="w-full max-w-md rounded-2xl border border-[var(--havenly-border)] bg-[var(--havenly-paper)] p-6 sm:p-10">
        <div className="mb-7 flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--havenly-text)] font-serif text-2xl text-[var(--havenly-paper)]">
            {initial}
          </div>
          <div className="min-w-0">
            <h1 className="truncate font-serif text-2xl sm:text-3xl">
              {user?.full_name}
            </h1>
            <p className="text-sm text-[var(--havenly-accent)]">
              {ROLE_LABELS[user?.role] || user?.role}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="full_name" className={labelClass}>
              Full name
            </label>
            <input
              id="full_name"
              name="full_name"
              type="text"
              autoComplete="name"
              value={form.full_name}
              onChange={handleChange}
              aria-invalid={!!errors.full_name}
              aria-describedby={
                errors.full_name ? "full_name-error" : undefined
              }
              className={inputClass}
            />
            {errors.full_name && (
              <span id="full_name-error" className={errorClass}>
                {errors.full_name}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              type="email"
              value={user?.email || ""}
              disabled
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className={labelClass}>
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={inputClass}
            />
            {errors.phone && (
              <span id="phone-error" className={errorClass}>
                {errors.phone}
              </span>
            )}
          </div>

          {serverError && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3.5 py-3 text-sm text-[var(--destructive)] dark:bg-red-950/40"
            >
              {serverError}
            </p>
          )}

          {success && (
            <p
              role="status"
              className="rounded-lg bg-green-50 px-3.5 py-3 text-sm text-green-800 dark:bg-green-950/40 dark:text-green-200"
            >
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={saving || unchanged}
            className="w-full rounded-lg bg-[var(--havenly-text)] py-3.5 font-semibold text-[var(--havenly-paper)] transition enabled:hover:bg-[var(--havenly-accent)] enabled:hover:text-[var(--havenly-accent-contrast)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
        </form>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-4 w-full rounded-lg border border-[var(--havenly-border)] py-3.5 font-semibold transition hover:border-[var(--havenly-accent)] hover:text-[var(--havenly-accent)]"
        >
          Log out
        </button>
      </section>
    </main>
  );
};

export default Profile;
