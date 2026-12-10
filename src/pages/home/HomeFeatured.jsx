import { useEffect, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { getProperties } from "../../services/propertyService";
import FeaturedCard from "./FeaturedCard";

const HomeFeatured = ({ actions }) => {
  const [listings, setListings] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    getProperties({ featured: true, limit: 3 }, signal)
      .then((result) => result.data.length ? result : getProperties({ limit: 3 }, signal))
      .then(({ data }) => {
        if (!signal.aborted) {
          setListings(data.map((property) => ({ ...property, id: property.id ?? property._id })));
        }
      })
      .catch(() => {
        if (!signal.aborted) setError("Could not load properties.");
      });

    return () => controller.abort();
  }, []);

  return (
    <section className="home-container featured-section" aria-labelledby="featured-heading">
      <div className="featured-heading-row">
        <div>
          <p className="section-eyebrow">CURATED HOMES</p>
          <h2 id="featured-heading">{listings?.some((property) => property.featured) ? "Featured properties" : "Explore properties"}</h2>
          <p className="section-description">Find spaces designed around comfort, location and your lifestyle.</p>
        </div>
        <Link className="section-link" to="/properties">
          Explore all properties <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <div className={"featured-grid grid grid-cols-1 sm:grid-cols-2" + (listings?.length === 3 ? " lg:grid-cols-3" : "")}>
        {listings?.map((property) => <FeaturedCard key={property.id} property={property} actions={actions} />)}
        {error && <p role="alert" className="section-description">{error}</p>}
        {!listings && !error && <p role="status" className="section-description">Loading properties...</p>}
        {listings?.length === 0 && <p className="section-description">No properties available yet.</p>}
      </div>
    </section>
  );
};

export default HomeFeatured;
