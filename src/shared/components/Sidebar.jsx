import {
  FiGrid,
  FiBox,
  FiFileText,
  FiSend,
  FiShield,
  FiCreditCard,
  FiUploadCloud,
  FiUsers,
  FiSettings,
  FiLogOut,
  FiChevronLeft,
  FiChevronRight,
  FiX,
} from "react-icons/fi";

import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "../../app/router/routePaths";

const Sidebar = ({
  sidebarOpen,
  setSidebarOpen,
  mobileSidebarOpen,
  setMobileSidebarOpen,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const defaultProductId = "1";

  const menuItems = [
    { label: "Dashboard", icon: FiGrid, path: ROUTES.DASHBOARD },
    { label: "Products", icon: FiBox, path: ROUTES.PRODUCTS },

    // SPECIAL WORKFLOW ITEM
    {
      label: "Workflow",
      icon: FiGrid,
      path: "WORKFLOW",
    },

    { label: "Quotes", icon: FiFileText, path: ROUTES.QUOTES },
    { label: "Proposals", icon: FiSend, path: ROUTES.PROPOSALS },
    { label: "Policies", icon: FiShield, path: ROUTES.POLICIES },
    { label: "Payments", icon: FiCreditCard, path: ROUTES.PAYMENTS },
    { label: "Bulk Upload", icon: FiUploadCloud, path: ROUTES.BULK_UPLOAD },
    { label: "Users", icon: FiUsers, path: ROUTES.USERS },
    { label: "Settings", icon: FiSettings, path: ROUTES.SETTINGS },
  ];

  const isWorkflowRoute = (pathname) => {
    return pathname.includes("/workflow");
  };

  return (
    <>
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          fixed md:relative z-50 flex h-screen flex-col
          bg-[var(--sidebar-bg)] text-white
          transition-all duration-300

          ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          ${sidebarOpen ? "md:w-64" : "md:w-20"}
          w-64
        `}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-[#1D3A5C] px-5 py-4">
          {sidebarOpen ? (
            <div>
              <h1 className="text-lg font-semibold">Insurance Admin</h1>
              <p className="text-[11px] text-slate-400">Lifecycle Platform</p>
            </div>
          ) : (
            <div className="mx-auto font-bold">IA</div>
          )}

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hidden md:flex h-8 w-8 items-center justify-center rounded-md hover:bg-[#142B45]"
          >
            {sidebarOpen ? <FiChevronLeft /> : <FiChevronRight />}
          </button>

          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="md:hidden"
          >
            <FiX />
          </button>
        </div>

        {/* MENU */}
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;

              const isWorkflow = item.path === "WORKFLOW";

              // ✅ FIXED ACTIVE LOGIC
              const isActive =
                isWorkflow
                  ? isWorkflowRoute(location.pathname)
                  : location.pathname === item.path;

              return (
                <button
                  key={item.label}
                  onClick={() => {
                    if (isWorkflow) {
                      navigate(`/products/${defaultProductId}/workflow`);
                      setMobileSidebarOpen(false);
                      return;
                    }

                    navigate(item.path);
                    setMobileSidebarOpen(false);
                  }}
                  className={`
                    relative flex w-full items-center gap-3
                    rounded-lg px-3 py-3 text-sm
                    transition-all duration-200

                    ${
                      isActive
                        ? "bg-[#00A3AD]/20 text-white"
                        : "text-slate-300 hover:bg-[#142B45]"
                    }
                  `}
                >
                  {isActive && (
                    <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r bg-[#00A3AD]" />
                  )}

                  <Icon
                    size={18}
                    className={isActive ? "text-[#00A3AD]" : ""}
                  />

                  {sidebarOpen && (
                    <span className="truncate">{item.label}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* FOOTER */}
        <div className="border-t border-[#1D3A5C] p-3">
          <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-slate-300 hover:bg-[#142B45]">
            <FiLogOut size={18} />
            {sidebarOpen && <span className="text-sm">Sign Out</span>}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;