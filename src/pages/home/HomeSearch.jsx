import { useEffect, useState } from "react";
import { FiMapPin, FiSearch } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { getProperties } from "../../services/propertyService";

const HomeSearch = () => {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [purpose, setPurpose] = useState("buy");
  const [type, setType] = useState("all");
  const [price, setPrice] = useState("any");
  const [properties, setProperties] = useState([]);
  const [suggestionsError, setSuggestionsError] = useState(false);
  const isRent = purpose === "rent";

  useEffect(() => {
    const controller = new AbortController();
    getProperties({ limit: 100 }, controller.signal)
      .then(({ data }) => {
        if (!controller.signal.aborted) setProperties(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setSuggestionsError(true);
      });
    return () => controller.abort();
  }, []);
  const types = [...new Set(properties.map((property) => property.type).filter((value) => typeof value === "string" && value.trim()))];
  const locations = [...new Set(properties.map((property) => property.location).filter((value) => typeof value === "string" && value.trim()))];

  function handleSearch(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    const city = location.trim();
    if (city) params.set("location", city);
    params.set("purpose", purpose);
    if (type !== "all") params.set("type", type);
    if (!isRent && price !== "any") params.set("price", price);
    navigate("/properties?" + params.toString());
  }

  return (
    <section className="home-search-section" aria-label="Find a property">
      <div className="home-container">
        <form className="home-search-form grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1.5fr_1fr_1fr_auto]" onSubmit={handleSearch}>
          <div className="home-search-tabs" role="group" aria-label="Property purpose">
            <button type="button" aria-pressed={purpose === "buy"} onClick={() => setPurpose("buy")}>Buy</button>
            <button type="button" aria-pressed={purpose === "rent"} onClick={() => setPurpose("rent")}>Rent</button>
          </div>
          <label className="search-field md:col-span-2 xl:col-span-1">
            <span>LOCATION</span>
            <span className="search-input-row">
              <FiMapPin aria-hidden="true" />
              <input
                type="text"
                list="home-locations"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="City or neighborhood"
              />
              <datalist id="home-locations">
                {locations.map((name) => <option key={name} value={name} />)}
              </datalist>
            </span>
          </label>
          <label className="search-field">
            <span>PROPERTY TYPE</span>
            <select value={type} onChange={(event) => setType(event.target.value)}>
              <option value="all">All properties</option>
              {types.map((name) => <option key={name} value={name.toLowerCase()}>{name}</option>)}
            </select>
          </label>
          <label className="search-field">
            <span>{isRent ? "PRICE (ANY)" : "PRICE RANGE"}</span>
            <select
              value={isRent ? "any" : price}
              disabled={isRent}
              title={isRent ? "Rental price ranges are not available yet" : "Select a purchase price range"}
              onChange={(event) => setPrice(event.target.value)}
            >
              <option value="any">Any price</option>
              <option value="under-5m">Under EGP 5M</option>
              <option value="5m-10m">EGP 5M–10M</option>
              <option value="over-10m">Over EGP 10M</option>
            </select>
          </label>
          <button className="home-search-button w-full md:col-span-2 xl:col-span-1" type="submit">
            <FiSearch aria-hidden="true" /> Search properties
          </button>
        </form>
        <div className="home-popular">
          <span>{suggestionsError ? "Location suggestions unavailable. You can still search." : locations.length ? "Explore locations:" : ""}</span>
          {locations.slice(0, 4).map((name) => (
            <Link key={name} to={"/properties?" + new URLSearchParams({ location: name, purpose })}>
              {name.split(",")[0]}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeSearch;
