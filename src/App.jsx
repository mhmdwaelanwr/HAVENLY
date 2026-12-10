import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SavedProperties from "./components/SavedProperties";
import { useFavorites } from "./hooks/useFavorites";
import { readPropertyIds, savePropertyIds } from "./utils/propertyStorage";
import "./propertyFeatures.css";

import Home from "./pages/home/Home";
import Properties from "./pages/properties/Properties";
import PropertyDetails from "./pages/propertyDetails/PropertyDetails";
import Favorites from "./pages/favorites/Favorites";
import CompareProperties from "./pages/compareProperties/CompareProperties";
import RecentlyViewed from "./pages/recentlyViewed/RecentlyViewed";
import ContactAgent from "./pages/contactAgent/ContactAgent";

import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import Profile from "./pages/profile/Profile";
import Contact from "./pages/contact/Contact";
import About from "./pages/about/About";
import NotFound from "./pages/notFound/NotFound";
import AdminLayout from "./pages/layout/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import { ROLES } from "./utils/roles";

const COMPARE_KEY = "havenly.compare";
const RECENT_KEY = "havenly.recentlyViewed";
const COMPARE_LIMIT = 3;
const RECENT_LIMIT = 10;

const App = () => {
  const { pathname } = useLocation();
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  const favorites = useFavorites();
  const [compareIds, setCompareIds] = useState(() =>
    readPropertyIds(COMPARE_KEY, COMPARE_LIMIT),
  );
  const [recentIds, setRecentIds] = useState(() =>
    readPropertyIds(RECENT_KEY, RECENT_LIMIT),
  );

  useEffect(() => {
    savePropertyIds(COMPARE_KEY, compareIds);
  }, [compareIds]);

  useEffect(() => {
    savePropertyIds(RECENT_KEY, recentIds);
  }, [recentIds]);

  function toggleCompare(id) {
    if (compareIds.includes(id)) {
      setCompareIds(compareIds.filter((savedId) => savedId !== id));
      return true;
    }
    if (compareIds.length >= COMPARE_LIMIT) return false;

    setCompareIds([...compareIds, id]);
    return true;
  }

  function removeRecent(id) {
    setRecentIds((ids) => ids.filter((viewedId) => viewedId !== id));
  }

  const actions = {
    favoriteIds: favorites.properties.map((property) => property.id),
    favoritesLoading: favorites.loading,
    pendingFavoriteIds: favorites.pendingIds,
    compareIds,
    compareLimit: COMPARE_LIMIT,
    onToggleFavorite: favorites.toggle,
    onToggleCompare: toggleCompare,
  };

  return (
    <div className="site-shell">
      {!isAdmin && <Header />}
      <div className="site-content">
        {!isAdmin && favorites.updateError && (
          <p role="alert" className="mx-auto max-w-7xl px-6 pt-4 text-sm text-[var(--destructive)]">
            {favorites.updateError}
          </p>
        )}
        <Routes>
          <Route path="/" element={<Home actions={actions} />} />
          <Route
            path="/properties"
            element={<Properties actions={actions} />}
          />
          <Route
            path="/properties/:id"
            element={
              <PropertyDetails
                actions={actions}
                setRecentIds={setRecentIds}
                recentLimit={RECENT_LIMIT}
              />
            }
          />
          <Route
            path="/properties/:id/contact-agent"
            element={<ContactAgent />}
          />
          <Route
            path="/compare"
            element={
              <SavedProperties
                ids={compareIds}
                onRemoveUnavailable={ids => setCompareIds(current => current.filter(id => !ids.includes(id)))}
              >
                {properties => (
                  <CompareProperties
                    properties={properties}
                    limit={COMPARE_LIMIT}
                    onRemove={toggleCompare}
                    onClear={() => setCompareIds([])}
                  />
                )}
              </SavedProperties>
            }
          />
          <Route
            path="/recently-viewed"
            element={
              <SavedProperties
                ids={recentIds}
                onRemoveUnavailable={ids => setRecentIds(current => current.filter(id => !ids.includes(id)))}
              >
                {properties => (
                  <RecentlyViewed
                    properties={properties}
                    actions={actions}
                    onRemove={removeRecent}
                    onClear={() => setRecentIds([])}
                  />
                )}
              </SavedProperties>
            }
          />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/favorites" element={<Favorites favorites={favorites} actions={actions} />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
          <Route
            element={<RoleRoute allowedRoles={[ROLES.OWNER, ROLES.ADMIN]} />}
          >
            <Route path="/admin/*" element={<AdminLayout />} />
          </Route>
        </Routes>
      </div>
      {!isAdmin && <Footer />}
    </div>
  );
};

export default App;
