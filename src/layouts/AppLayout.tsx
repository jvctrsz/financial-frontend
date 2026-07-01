import { Bars3Icon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import UserMenu from "@/components/layout/UserMenu/UserMenu";

const PAGE_TITLES: Record<string, string> = {
  "/": "Inicio",
  "/cartoes": "Cartões",
};

const AppLayout = () => {
  const location = useLocation();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const pageTitle = PAGE_TITLES[location.pathname] ?? "Zaimu";

  const openMobileSidebar = () => setIsMobileSidebarOpen(true);
  const closeMobileSidebar = () => setIsMobileSidebarOpen(false);
  const toggleSidebarCollapsed = () =>
    setIsSidebarCollapsed((currentCollapsed) => !currentCollapsed);

  return (
    <div className="flex min-h-screen bg-app-bg text-app-text">
      <Sidebar
        collapsed={isSidebarCollapsed}
        mobileOpen={isMobileSidebarOpen}
        onCloseMobile={closeMobileSidebar}
        onToggleCollapsed={toggleSidebarCollapsed}
      />

      {isMobileSidebarOpen && (
        <button
          type="button"
          aria-label="Fechar sidebar"
          onClick={closeMobileSidebar}
          className="fixed inset-0 z-40 bg-app-text/45 md:hidden"
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-20 shrink-0 items-center justify-between border-b border-app-border bg-surface px-4 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={openMobileSidebar}
              aria-label="Abrir sidebar"
              className="flex size-10 shrink-0 items-center justify-center rounded-xl text-app-text transition-colors hover:bg-app-bg md:hidden"
            >
              <Bars3Icon className="size-5" />
            </button>
            <h1 className="truncate text-lg font-bold md:text-2xl">
              {pageTitle}
            </h1>
          </div>
          <UserMenu />
        </header>
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
