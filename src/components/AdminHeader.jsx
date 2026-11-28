import { Link, useNavigate } from "react-router-dom";
import { FiUser, FiLogOut, FiMoon, FiSun, FiExternalLink } from "react-icons/fi";
import logo from "../assets/havenly-logo.svg";
import useTheme from "../hooks/useTheme";
import "./Layout.css";

function AdminHeader({ adminName = "Administrator", onLogout }) {
  const navigate = useNavigate();

  const { theme, toggleTheme } = useTheme();

  function handleLogout() {
    if (onLogout) {
      onLogout();
    }

    navigate("/login");
  }

  return (
    <header className="site-header admin-header">
      <div className="site-header-inner">

        <div className="flex items-center gap-4">
          <Link to="/admin" className="havenly-brand">
            <img src={logo} alt="" width="36" height="36" />
            <span>HAVENLY</span>
          </Link>

          <span
            className="hidden sm:inline-block border-l pl-4 text-sm font-medium tracking-wide"
            style={{
              borderColor: "var(--havenly-border)",
              color: "var(--havenly-muted)",
            }}
          >
            Admin Panel
          </span>
        </div>

        <div className="admin-header-actions">

          <Link to="/" className="admin-view-site" aria-label="View website" title="View website">
            <FiExternalLink aria-hidden="true" /> <span>View site</span>
          </Link>
          <button
            type="button"
            className="theme-button"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "Enable dark mode"
                : "Enable light mode"
            }
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            {theme === "light" ? <FiMoon aria-hidden="true" /> : <FiSun aria-hidden="true" />}
          </button>

          <div
            className="hidden sm:flex items-center gap-2"
            style={{ color: "var(--havenly-text)" }}
          >
            <FiUser size={19} />

            <span className="text-sm font-medium">
              {adminName}
            </span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            aria-label="Logout"
            className="admin-logout flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-75"
            style={{
              backgroundColor: "var(--havenly-text)",
              color: "var(--havenly-paper)",
            }}
          >
            <FiLogOut size={16} />
            <span>Logout</span>
          </button>

        </div>
      </div>
    </header>
  );
}

export default AdminHeader;
