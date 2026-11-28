import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import PropertyImage from "../../components/PropertyImage";
import { properties } from "../../data/properties";

export default function LifestyleCard({ type, title, description, fallback }) {
  const listing = properties.find((property) => property.type.toLowerCase() === type);

  return (
    <Link className="lifestyle-card" to={"/properties?type=" + type}>
      <div className="lifestyle-photo">
        <PropertyImage src={listing?.image} fallback={fallback} />
      </div>
      <div className="lifestyle-copy">
        <span>{type === "villa" ? "VILLAS" : "APARTMENTS"}</span>
        <h3>{title}</h3>
        <p>{description} <FiArrowUpRight aria-hidden="true" /></p>
      </div>
    </Link>
  );
}
