import { findProperty } from "../data/properties";

export function isLivePropertyId(id) {
  return typeof id === "string" && /^[a-f\d]{24}$/i.test(id);
}

export function readPropertyIds(key, limit) {
  try {
    const ids = JSON.parse(localStorage.getItem(key));
    if (!Array.isArray(ids)) return [];

    const validIds = ids.filter((id, index) => (
      ids.indexOf(id) === index && (isLivePropertyId(id) || (Number.isInteger(id) && findProperty(id)))
    ));
    return validIds.slice(0, limit);
  } catch {
    return [];
  }
}

export function savePropertyIds(key, ids) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    return;
  }
}
