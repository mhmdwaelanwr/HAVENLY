import { FiArrowUpRight, FiHeart, FiMapPin } from "react-icons/fi";
import { Link } from "react-router-dom";
import PropertyImage from "../../components/PropertyImage";

export default function FeaturedCard({ property, actions }) {
  const saved = actions.favoriteIds.includes(property.id);

  return (
    <article className="featured-card">
      <Link to={`/properties/${property.id}`} className="featured-card-link">
        <div className="featured-card-image">
          <PropertyImage src={property.image || property.images?.[0]} type={property.type} alt={property.title} />
          <span className="sale-tag">{property.purpose === "rent" ? "FOR RENT" : "FOR SALE"}</span>
        </div>
        <div className="featured-card-body">
          <p className="home-property-location"><FiMapPin aria-hidden="true" /> {property.location}</p>
          <h3>{property.title}</h3>
          <p className="home-property-price">EGP {Number(property.price).toLocaleString("en-US")}</p>
          <p className="home-property-details">
            {property.bedrooms} beds · {property.bathrooms} baths · {property.area} m²
          </p>
          <span className="card-details-link">View property <FiArrowUpRight aria-hidden="true" /></span>
        </div>
      </Link>
      <button
        type="button"
        className="favorite-symbol disabled:opacity-60"
        aria-label={(saved ? "Remove " : "Save ") + property.title}
        aria-pressed={saved}
        disabled={actions.favoritesLoading || actions.pendingFavoriteIds.includes(property.id)}
        onClick={() => actions.onToggleFavorite(property)}
      >
        <FiHeart size={20} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
      </button>
    </article>
  );
}
