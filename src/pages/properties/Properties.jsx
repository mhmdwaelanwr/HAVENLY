import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PropertyFilters from "./PropertyFilters";
import PropertyCard from "../../components/PropertyCard";
import { getProperties } from "../../services/propertyService";

const PROPERTY_TYPES = ["Apartment", "Villa", "House", "Townhouse", "Studio"];

const priceRanges = {
  "under-5m": { minPrice: "", maxPrice: "4999999" },
  "5m-10m": { minPrice: "5000000", maxPrice: "10000000" },
  "over-10m": { minPrice: "10000001", maxPrice: "" },
};

function filtersFromSearch(params) {
  const type = params.get("type")?.toLowerCase();
  const purpose = params.get("purpose");
  const range = priceRanges[params.get("price")];

  return {
    type: PROPERTY_TYPES.find((item) => item.toLowerCase() === type) ?? "All Types",
    purpose: purpose === "buy" || purpose === "rent" ? purpose : "",
    location: params.get("location") ?? "",
    minPrice: range?.minPrice ?? "",
    maxPrice: range?.maxPrice ?? "",
    bedrooms: "",
    bathrooms: "",
  };
}

const PropertyListing = ({ actions, initialFilters }) => {
  const [filters, setFilters] = useState(initialFilters);
  const [sortBy, setSortBy] = useState("default");
  const [page, setPage] = useState(1);
  const [propertiesList, setPropertiesList] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    getProperties(
      {
        type: filters.type !== "All Types" ? filters.type : undefined,
        purpose: filters.purpose || undefined,
        location: filters.location.trim() || undefined,
        minPrice: filters.minPrice || undefined,
        maxPrice: filters.maxPrice || undefined,
        bedrooms: filters.bedrooms || undefined,
        bathrooms: filters.bathrooms || undefined,
        sortBy: sortBy !== "default" ? sortBy : undefined,
        page,
      },
      controller.signal
    )
      .then(({ data, pagination: pageInfo }) => {
        if (!controller.signal.aborted) {
          setPropertiesList(data);
          setPagination(pageInfo);
        }
      })
      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(err.message || "Failed to load properties");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [filters, sortBy, page]);

  function startLoading() {
    setLoading(true);
    setError("");
  }

  function handlePageChange(nextPage) {
    if (nextPage === page) return;
    startLoading();
    setPage(nextPage);
  }

  const handleFiltersChange = (nextFilters) => {
    startLoading();
    setPage(1);
    setFilters(nextFilters);
  };

  const totalCount = pagination?.totalProperties ?? propertiesList.length;

  return (
    <main className="property-theme min-h-screen px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <h1 className="property-heading">
            Discover Your Next Home
          </h1>
          <p className="mt-3 property-muted">
            Explore our curated collection of properties tailored to your lifestyle.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
          <PropertyFilters
            filters={filters}
            setFilters={handleFiltersChange}
            onApply={() => handlePageChange(1)}
          />

          <section>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold">
                  Available Properties
                </h2>
                <p className="mt-1 text-sm property-muted">
                  {loading ? "Loading properties..." : `${totalCount} Properties Found`}
                </p>
              </div>

              <select
                value={sortBy}
                onChange={(e) => {
                  if (e.target.value === sortBy) return;
                  startLoading();
                  setPage(1);
                  setSortBy(e.target.value);
                }}
                aria-label="Sort properties"
                className="property-input listing-sort"
              >
                <option value="default">Sort By</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>

            {error ? (
              <p className="py-10 text-center text-red-500">{error}</p>
            ) : loading ? (
              <p className="py-10 text-center property-muted">Loading properties...</p>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-2">
                  {propertiesList.length > 0 ? (
                    propertiesList.map((property) => (
                      <PropertyCard
                        key={property.id || property._id}
                        property={{ ...property, id: property.id || property._id }}
                        actions={actions}
                      />
                    ))
                  ) : (
                    <p className="col-span-full py-10 text-center property-muted">
                      No properties found. Try changing your filters.
                    </p>
                  )}
                </div>

                {pagination && pagination.totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-4">
                    <button
                      type="button"
                      disabled={!pagination.hasPrevPage}
                      onClick={() => handlePageChange(page - 1)}
                      className="property-button disabled:opacity-50"
                    >
                      Previous
                    </button>
                    <span className="text-sm property-muted">
                      Page {pagination.currentPage} of {pagination.totalPages}
                    </span>
                    <button
                      type="button"
                      disabled={!pagination.hasNextPage}
                      onClick={() => handlePageChange(page + 1)}
                      className="property-button disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default function Properties({ actions }) {
  const [searchParams] = useSearchParams();

  return (
    <PropertyListing
      key={searchParams.toString()}
      actions={actions}
      initialFilters={filtersFromSearch(searchParams)}
    />
  );
}
