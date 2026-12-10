import { useEffect, useState } from "react";
import { findProperty } from "../data/properties";
import { getPropertyById } from "../services/propertyService";
import { isLivePropertyId } from "../utils/propertyStorage";

export default function SavedProperties({ ids, onRemoveUnavailable, children }) {
  const [result, setResult] = useState(null);
  useEffect(() => {
    if (!ids.some(isLivePropertyId)) return;

    const controller = new AbortController();
    Promise.all(ids.map(async id => {
      if (!isLivePropertyId(id)) return { id, property: findProperty(id) };
      try {
        return { id, property: await getPropertyById(id, controller.signal) };
      } catch {
        return { id, failed: true };
      }
    })).then(rows => {
      if (!controller.signal.aborted) setResult({ ids, rows });
    });
    return () => controller.abort();
  }, [ids]);

  if (!ids.some(isLivePropertyId)) return children(ids.map(findProperty).filter(Boolean));
  if (result?.ids !== ids) return <p className="property-theme property-page" role="status">Loading saved properties…</p>;

  const unavailable = result.rows.filter(row => !row.property && !row.failed).map(row => row.id);
  const failed = result.rows.some(row => row.failed);
  return (
    <>
      {children(result.rows.map(row => row.property).filter(Boolean))}
      {(failed || unavailable.length > 0) && (
        <aside className="property-theme mx-auto max-w-7xl px-6 pb-6">
          {failed && <p className="property-error" role="alert">Some saved properties could not load. Refresh to try again.</p>}
          {unavailable.length > 0 && (
            <button className="property-button" onClick={() => onRemoveUnavailable(unavailable)}>Remove unavailable listings</button>
          )}
        </aside>
      )}
    </>
  );
}
