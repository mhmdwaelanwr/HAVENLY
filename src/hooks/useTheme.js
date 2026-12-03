import { useEffect, useState } from "react";

const THEME_KEY = "havenly-theme";

const getTheme = () => {
  const active = document.documentElement.dataset.theme;
  const fallback = active === "light" || active === "dark"
    ? active
    : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "light" || saved === "dark" ? saved : fallback;
  } catch {
    return fallback;
  }
};

const useTheme = () => {
  const [theme, setTheme] = useState(getTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      return;
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => current === "light" ? "dark" : "light");
  };

  return { theme, toggleTheme };
};

export default useTheme;
