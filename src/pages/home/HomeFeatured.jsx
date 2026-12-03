import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { properties } from "../../data/properties";
import FeaturedCard from "./FeaturedCard";

const HomeFeatured = ({ actions }) => {
  const featured = properties.filter((property) => property.featured);
  const listings = featured.length ? featured.slice(0, 3) : properties.slice(0, 3);

  return (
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
  );
};

export default HomeFeatured;
