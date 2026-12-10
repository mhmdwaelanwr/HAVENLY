
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiMapPin, FiHeart, FiCheck } from "react-icons/fi";

import PropertyImage from "../../components/PropertyImage";
import { formatPrice } from "../../data/properties";
import { getPropertyById } from "../../services/propertyService";

export default function PropertyDetails({
  actions,
  setRecentIds,
  recentLimit,
}) {
  const { id } = useParams();

  return (
    <PropertyDetailsContent
      key={id}
      id={id}
      actions={actions}
      setRecentIds={setRecentIds}
      recentLimit={recentLimit}
    />
  );
}

function PropertyDetailsContent({ id, actions, setRecentIds, recentLimit }) {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    getPropertyById(id, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setProperty(data ? { ...data, id: data.id || data._id } : null);
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message || "Failed to load property details");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [id]);

  // Add property to recently viewed
  useEffect(() => {
    if (!property) return;

    setRecentIds((ids) => {
      const newIds = ids.filter((item) => item !== property.id);

      return [property.id, ...newIds].slice(0, recentLimit);
    });
  }, [property, setRecentIds, recentLimit]);

  const isFavorite = property
    ? actions.favoriteIds.includes(property.id)
    : false;

  if (loading) {
    return (
      <main className="property-theme min-h-screen p-10 text-center">
        <p className="property-muted">Loading property details...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="property-theme min-h-screen p-10 text-center">
        <p className="text-red-500">{error}</p>
        <Link to="/properties" className="property-button mt-5 inline-block">
          Back to Properties
        </Link>
      </main>
    );
  }

  if (!property) {
    return (
      <main className="property-theme min-h-screen p-10 text-center">
        <h1 className="text-3xl font-bold">Property Not Found</h1>
        <Link to="/properties" className="property-button mt-5 inline-block">
          Back to Properties
        </Link>
      </main>
    );
  }

  const images = property.images?.length
    ? property.images
    : [property.image];

  return (
    <main className="property-theme min-h-screen px-6 py-10">
      <div className="mx-auto max-w-7xl">

        <Link to="/properties" className="property-link">
          ← Back to Properties
        </Link>

        <div className="my-8">
          <p className="property-muted flex items-center gap-2">
            <FiMapPin />
            {property.location}
          </p>

          <h1 className="property-heading mt-3">
            {property.title}
          </h1>

          <p className="mt-3 text-2xl font-bold">
            {formatPrice(property.price)}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <PropertyImage
            src={images[activeImage]}
            type={property.type}
            eager
            alt={property.title}
            className="h-80 w-full rounded-xl md:h-96"
          />

          <div className="grid grid-cols-2 gap-3">
            {images.map((image, index) => (
              <PropertyImage
                key={index}
                src={image}
                type={property.type}
                alt={property.title}
                onClick={() => setActiveImage(index)}
                className="h-36 w-full cursor-pointer rounded-lg"
              />
            ))}
          </div>
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Property Overview</h2>

          <div className="property-panel mt-5 grid grid-cols-2 gap-6 p-6 md:grid-cols-4">
            <p>Bedrooms: {property.bedrooms}</p>
            <p>Bathrooms: {property.bathrooms}</p>
            <p>Area: {property.area} m²</p>
            <p>Type: {property.type}</p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Description</h2>

          <p className="property-muted mt-4 leading-8">
            {property.description || "No description available."}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Amenities</h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {property.amenities?.map((item) => (
              <p key={item} className="flex items-center gap-2">
                <FiCheck />
                {item}
              </p>
            ))}
          </div>
        </section>

  <section className="property-panel mt-10 p-6 text-center">
  <h2 className="text-2xl font-bold">Contact Agent</h2>

  <h3 className="mt-4 font-semibold">
    {property.agent?.name || "Havenly Sales Team"}
  </h3>

  <p className="property-muted mt-2">
    {property.agent?.role || "Property Consultant"}
  </p>

  <div className="mt-5 flex flex-col gap-3">
    <button
      type="button"
      aria-pressed={isFavorite}
      disabled={actions.favoritesLoading || actions.pendingFavoriteIds.includes(property.id)}
      onClick={() => actions.onToggleFavorite(property)}
      className="property-button flex items-center justify-center gap-2 disabled:opacity-60"
    >
      <FiHeart fill={isFavorite ? "currentColor" : "none"} />
      {isFavorite ? "Remove Favorite" : "Add to Favorites"}
    </button>

    <Link
      to={`/properties/${property.id}/contact-agent`}
      className="property-button property-primary flex justify-center"
    >
      Contact Agent
    </Link>
  </div>
</section>

      </div>
    </main>
  );
}
