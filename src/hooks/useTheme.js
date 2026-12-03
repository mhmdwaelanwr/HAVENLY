import { useEffect, useState } from "react";

const THEME_KEY = "havenly-theme";

const getTheme = () => {
  let fallback = document.documentElement.dataset.theme;

  if (fallback !== "light" && fallback !== "dark") {
    fallback = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return fallback;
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
