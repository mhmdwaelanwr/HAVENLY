import { Link } from "react-router-dom";
import { FaFacebookF, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import "./Layout.css";

const siteUrl = "https://havenly-kappa.vercel.app";
const shareUrl = encodeURIComponent(siteUrl);
const socialLinks = [
  { label: "Share on Facebook", url: "https://www.facebook.com/sharer/sharer.php?u=" + shareUrl, Icon: FaFacebookF },
  { label: "Share on WhatsApp", url: "https://wa.me/?text=" + shareUrl, Icon: FaWhatsapp },
  { label: "Share on LinkedIn", url: "https://www.linkedin.com/sharing/share-offsite/?url=" + shareUrl, Icon: FaLinkedinIn },
];

const footerGroups = [
  { title: "Find a home", links: [
    { label: "All properties", to: "/properties" },
    { label: "Properties for sale", to: "/properties?purpose=buy" },
    { label: "Properties for rent", to: "/properties?purpose=rent" },
    { label: "Villas", to: "/properties?type=villa" },
    { label: "Apartments", to: "/properties?type=apartment" },
  ] },
  { title: "Your account", links: [
    { label: "Sign in", to: "/login" },
    { label: "Create an account", to: "/register" },
    { label: "Saved properties", to: "/favorites" },
    { label: "Compare properties", to: "/compare" },
    { label: "Recently viewed", to: "/recently-viewed" },
  ] },
  { title: "HAVENLY", links: [
    { label: "About us", to: "/about" },
    { label: "Contact us", to: "/contact" },
    { label: "List a property", to: "/admin/add-property" },
  ] },
];

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="footer-intro col-span-2 lg:col-span-1">
          <Link to="/" className="footer-brand">HAVENLY</Link>
          <p>Find your place. Explore homes across Egypt and discover a neighborhood that feels like yours.</p>
          <p className="footer-social-label">Share HAVENLY</p>
          <div className="footer-social flex items-center gap-3">
            {socialLinks.map(({ label, url, Icon }) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        {footerGroups.map(({ title, links }) => (
          <nav className="footer-group" key={title} aria-label={title + " footer navigation"}>
            <h2>{title}</h2>
            {links.map(({ to, label }) => (
              <Link key={to} to={to}>{label}</Link>
            ))}
          </nav>
        ))}
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} HAVENLY</span>
        <span>FIND YOUR PLACE · EGYPT</span>
      </div>
    </footer>
  );
};

export default Footer;
