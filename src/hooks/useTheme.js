import { useSyncExternalStore } from "react";
import { createThemeStore } from "./themeStore.mjs";

const store = createThemeStore(
  document.documentElement,
  () => window.localStorage,
  () => window.matchMedia("(prefers-color-scheme: dark)").matches,
);

const useTheme = () => {
  const theme = useSyncExternalStore(store.subscribe, store.getSnapshot);
  return { theme, toggleTheme: store.toggle };
};

export default useTheme;
