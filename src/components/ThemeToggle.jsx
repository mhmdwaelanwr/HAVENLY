import { FiMoon, FiSun } from "react-icons/fi";
import useTheme from "../hooks/useTheme";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      className="theme-button public-theme-toggle"
      onClick={toggleTheme}
      aria-pressed={theme === "dark"}
      aria-label="Dark mode"
      title={theme === "light" ? "Enable dark mode" : "Enable light mode"}
    >
      <span className="theme-track" aria-hidden="true">
        <FiSun />
        <FiMoon />
        <span className="theme-thumb" />
      </span>
    </button>
  );
};

export default ThemeToggle;
