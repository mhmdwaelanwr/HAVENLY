import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { addFavorite, getFavorites, removeFavorite } from "../services/favoriteService";
import { useAuth } from "./useAuth";

export function useFavorites() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const token = isAuthenticated ? localStorage.getItem("token") : null;
  const location = useLocation();
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [retryCount, setRetryCount] = useState(0);
  const request = useRef(null);
  const current = result && result.token === token && result.retryCount === retryCount ? result : null;
  const loading = authLoading || Boolean(token && !current);
  const properties = current?.properties ?? [];

  useEffect(() => {
    if (!token) return;

    const controller = new AbortController();
    const { signal } = controller;
    request.current = { signal, pending: new Set() };

    getFavorites(token, signal)
      .then((properties) => {
        if (!signal.aborted) setResult({ token, retryCount, properties, pendingIds: [] });
      })
      .catch((error) => {
        if (!signal.aborted) {
          setResult({ token, retryCount, loadError: error.message, pendingIds: [] });
        }
      });

    return () => {
      controller.abort();
      request.current = null;
    };
  }, [token, retryCount]);

  async function toggle(property) {
    if (loading) return;
    if (!token) {
      navigate("/login", { state: { from: location } });
      return;
    }
    if (current.loadError) {
      navigate("/favorites");
      return;
    }

    const session = request.current;
    const { id } = property;
    if (!session || session.pending.has(id)) return;

    const { signal, pending } = session;
    const saved = properties.some((item) => item.id === id);
    pending.add(id);
    setResult((state) => ({ ...state, updateError: "", pendingIds: [...pending] }));

    try {
      if (saved) await removeFavorite(id, token, signal);
      else await addFavorite(id, token, signal);

      if (signal.aborted) return;
      setResult((state) => ({
        ...state,
        properties: saved
          ? state.properties.filter((item) => item.id !== id)
          : [...state.properties, property],
      }));
    } catch (error) {
      if (!signal.aborted) setResult((state) => ({ ...state, updateError: error.message }));
    } finally {
      pending.delete(id);
      if (!signal.aborted) {
        const pendingIds = [...pending];
        setResult((state) => ({ ...state, pendingIds }));
      }
    }
  }

  return {
    properties,
    loading,
    pendingIds: current?.pendingIds ?? [],
    loadError: current?.loadError,
    updateError: current?.updateError,
    retry: () => setRetryCount((count) => count + 1),
    toggle,
  };
}
