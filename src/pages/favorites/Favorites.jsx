import PropertyCollection from "../../components/PropertyCollection";

const Favorites = ({ favorites, actions }) => {
  if (favorites.loading || favorites.loadError) {
    return (
      <main className="property-theme property-page">
        <div className="mx-auto max-w-7xl">
          <h1 className="property-heading mb-8">Favorites</h1>
          <div className="property-panel p-8 text-center">
            {favorites.loading ? (
              <p role="status" className="property-muted">Loading favorites...</p>
            ) : (
              <>
                <p role="alert" className="property-error">{favorites.loadError}</p>
                <button type="button" className="property-button mt-4" onClick={favorites.retry}>
                  Try again
                </button>
              </>
            )}
          </div>
        </div>
      </main>
    );
  }

  return (
    <PropertyCollection
      title="Favorites"
      emptyTitle="No favorites yet"
      emptyMessage="Tap the heart on a property to save it here."
      properties={favorites.properties}
      actions={actions}
    />
  );
};

export default Favorites;
