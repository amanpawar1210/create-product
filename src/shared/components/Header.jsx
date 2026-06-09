import { FiBell, FiMenu } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";

const Header = ({ setMobileSidebarOpen }) => {
  return (
    <header
      className="
        h-16
        bg-[var(--header-bg)]
        border-b border-[var(--border-color)]
        px-6
        flex items-center justify-between
      "
    >
      <div className="flex items-center gap-4">
        <button
          className="md:hidden"
          onClick={() => setMobileSidebarOpen(true)}
        >
          <FiMenu
            size={22}
            className="text-[var(--text-primary)]"
          />
        </button>

        <h1
          className="
            font-semibold
            text-[var(--text-primary)]
          "
        >
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />

        <button
          className="
            w-9 h-9 rounded-full
            bg-slate-100
            flex items-center justify-center
          "
        >
          <FiBell />
        </button>

        <div
          className="
            w-9 h-9 rounded-full
            bg-[var(--primary-accent)]
            text-white
            flex items-center justify-center
            font-semibold
          "
        >
          AP
        </div>
      </div>
    </header>
  );
};

export default Header;