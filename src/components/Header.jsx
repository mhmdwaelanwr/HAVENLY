import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiMoon, FiSun, FiX, FiUser } from "react-icons/fi";
import logo from "../assets/havenly-logo.svg";
import useTheme from "../hooks/useTheme";
import "./Layout.css";

const navigationLinks = [
  { label: "Home", to: "/" },
  { label: "Buy", to: "/properties?purpose=buy" },
  { label: "Rent", to: "/properties?purpose=rent" },
  { label: "Properties", to: "/properties" },
  { label: "About", to: "/about" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { pathname, search } = useLocation();
  const purpose = new URLSearchParams(search).get("purpose");
  const currentPage = pathname === "/properties" && ["buy", "rent"].includes(purpose)
    ? pathname + "?purpose=" + purpose
    : pathname;
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  function closeMenu() {
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;

    function handleKey(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handleOutside(event) {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    }

    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", handleOutside);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", handleOutside);
    };
  }, [menuOpen]);

  return (
    <header className="site-header public-header" ref={headerRef}>
      <div className="site-header-inner">
        <Link to="/" className="havenly-brand" onClick={closeMenu}>
          <img src={logo} alt="" width="36" height="36" />
          <span>HAVENLY</span>
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className="mobile-menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="havenly-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>

        <nav
          id="havenly-navigation"
          className={"site-navigation" + (menuOpen ? " is-open" : "")}
          aria-label="Main navigation"
        >
          <div className="navigation-links">
            {navigationLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                className={"navigation-link" + (currentPage === link.to ? " active" : "")}
                aria-current={currentPage === link.to ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="navigation-actions">
            <button
              type="button"
              className="theme-button public-theme-toggle"
              onClick={toggleTheme}
              aria-pressed={theme === "dark"}
              aria-label="Dark mode"
              title={theme === "light" ? "Enable dark mode" : "Enable light mode"}
            >
              <span className="theme-track" aria-hidden="true">
                <FiSun /><FiMoon /><span className="theme-thumb" />
              </span>
              <span className="mobile-theme-label">
                {theme === "light" ? "Dark mode" : "Light mode"}
              </span>
            </button>
            <Link to="/login" className="header-sign-in" onClick={closeMenu}>
              <FiUser aria-hidden="true" /> Sign in
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
