import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import heroHouse from "../../assets/hero-house.svg";
import villaArtwork from "../../assets/property-villa.svg";
import apartmentArtwork from "../../assets/property-apartment.svg";
import PropertyImage from "../../components/PropertyImage";
import { properties } from "../../data/properties";
import HomeSearch from "./HomeSearch";
import FeaturedCard from "./FeaturedCard";
import LifestyleCard from "./LifestyleCard";
import "./Home.css";

const heroPhoto = "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&auto=format&fit=crop&q=85";

function Home({ actions }) {
  const featured = properties.filter((property) => property.featured);
  const listings = featured.length ? featured.slice(0, 3) : properties.slice(0, 3);

  return (
    <main className="home-page">
      <section className="home-hero" aria-labelledby="home-heading">
        <div className="home-hero-art">
          <PropertyImage src={heroPhoto} fallback={heroHouse} eager />
        </div>
        <div className="home-hero-overlay" />
        <div className="home-container home-hero-content">
          <p className="hero-eyebrow">DISCOVER YOUR NEXT ADDRESS</p>
          <h1 id="home-heading">Find a home<br />that feels like you.</h1>
          <p className="hero-description">
            Buy or rent a home that fits your life. Explore properties across Egypt, from city apartments to spacious villas.
          </p>
        </div>
      </section>

      <HomeSearch />

      <section className="home-container featured-section" aria-labelledby="featured-heading">
        <div className="featured-heading-row">
          <div>
            <p className="section-eyebrow">CURATED HOMES</p>
            <h2 id="featured-heading">{featured.length ? "Featured properties" : "Explore properties"}</h2>
            <p className="section-description">Find spaces designed around comfort, location and your lifestyle.</p>
          </div>
          <Link className="section-link" to="/properties">
            Explore all properties <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className={"featured-grid grid grid-cols-1 sm:grid-cols-2" + (listings.length === 3 ? " lg:grid-cols-3" : "")}>
          {listings.map((property) => <FeaturedCard key={property.id} property={property} actions={actions} />)}
          {listings.length === 0 && <p className="section-description">No properties available yet.</p>}
        </div>
      </section>

      <section className="home-benefits" aria-label="How HAVENLY works">
        <div className="home-container benefits-grid grid grid-cols-1 md:grid-cols-3">
          <div>
            <span>01 / DISCOVER</span>
            <h3>Search with ease</h3>
            <p>Filter homes by neighborhood, budget and property type.</p>
            <Link to="/properties">Browse properties <FiArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div>
            <span>02 / SHORTLIST</span>
            <h3>Save &amp; compare</h3>
            <p>Keep the homes you like and compare their details side by side.</p>
            <Link to="/favorites">Your favorites <FiArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div>
            <span>03 / CONNECT</span>
            <h3>Take the next step</h3>
            <p>Find owner and agent details on each property page.</p>
            <Link to="/properties">Find a home <FiArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="home-container lifestyle-section" aria-labelledby="lifestyle-heading">
        <p className="section-eyebrow">FIND WHAT FEELS LIKE HOME</p>
        <h2 id="lifestyle-heading">A home for every chapter.</h2>
        <div className="lifestyle-grid grid grid-cols-1 md:grid-cols-2">
          <LifestyleCard type="villa" title="Distinctive villas" description="Discover thoughtful spaces" fallback={villaArtwork} />
          <LifestyleCard type="apartment" title="City living, refined" description="Explore elegant apartments" fallback={apartmentArtwork} />
        </div>
      </section>
    </main>
  );
}

export default Home;
