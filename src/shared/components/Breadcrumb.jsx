import React from "react";
import { Link, useLocation } from "react-router-dom";

const routeNameMap = {
  products: "Products",
  quotes: "Quotes",
  proposals: "Proposals",
  policies: "Policies",
  payments: "Payments",
  "bulk-upload": "Bulk Upload",
  users: "Users",
  settings: "Settings",
  create: "Create",
};

const Breadcrumb = () => {
  const location = useLocation();

  const pathnames = location.pathname
    .split("/")
    .filter((x) => x);

  return (
    <nav className="text-sm text-[var(--text-secondary)]">
      <ul className="flex items-center space-x-2">
        {/* Home / Dashboard */}
        <li>
          <Link
            to="/"
            className="hover:text-[var(--text-primary)]"
          >
            Dashboard
          </Link>
        </li>

        {pathnames.map((segment, index) => {
          const to = `/${pathnames.slice(0, index + 1).join("/")}`;

          const isLast = index === pathnames.length - 1;

          return (
            <li key={to} className="flex items-center space-x-2">
              <span>/</span>

              {isLast ? (
                <span className="text-[var(--text-primary)] font-medium">
                  {routeNameMap[segment] || segment}
                </span>
              ) : (
                <Link
                  to={to}
                  className="hover:text-[var(--text-primary)]"
                >
                  {routeNameMap[segment] || segment}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Breadcrumb;