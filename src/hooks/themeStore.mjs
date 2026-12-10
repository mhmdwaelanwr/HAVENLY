const THEME_KEY = "havenly-theme";

export function createThemeStore(root, getStorage, prefersDark) {
  const listeners = new Set();
  let theme = root.dataset.theme;
  if (theme !== "light" && theme !== "dark") {
    theme = prefersDark() ? "dark" : "light";
  }
  try {
    const saved = getStorage().getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") theme = saved;
  } catch { /* Storage may be unavailable. */ }
  root.dataset.theme = theme;

  return {
    getSnapshot: () => theme,
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    toggle() {
      theme = theme === "light" ? "dark" : "light";
      root.dataset.theme = theme;
      try {
        getStorage().setItem(THEME_KEY, theme);
      } catch { /* Keep the current session theme. */ }
      listeners.forEach((listener) => listener());
    },
  };
}
