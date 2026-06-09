import { useState } from "react";
import { Outlet } from "react-router-dom";

import Header from "../../shared/components/Header";
import Sidebar from "../../shared/components/Sidebar";

const MainLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div
      className="
        flex
        h-screen
        overflow-hidden
        bg-[var(--page-bg)]
      "
    >
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        mobileSidebarOpen={mobileSidebarOpen}
        setMobileSidebarOpen={setMobileSidebarOpen}
      />

      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          setMobileSidebarOpen={setMobileSidebarOpen}
        />

        <main
          className="
            flex-1
            overflow-y-auto
            bg-[var(--page-bg)]
            p-4
            md:p-6
          "
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;