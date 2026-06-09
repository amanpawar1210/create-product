import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../hooks/useTheme";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="
        flex items-center justify-center
        h-9 w-9
        rounded-full
        border border-[var(--border-color)]
        bg-[var(--card-bg)]
        text-[var(--text-primary)]
        hover:bg-slate-100
        transition-all
      "
    >
      {theme === "light" ? (
        <FiMoon size={18} />
      ) : (
        <FiSun size={18} />
      )}
    </button>
  );
};

export default ThemeToggle;