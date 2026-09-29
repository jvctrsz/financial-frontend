import { Bars3Icon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "@/components/layout/Sidebar/Sidebar";
import UserMenu from "@/components/layout/UserMenu/UserMenu";
import MoreNavigation from "@/components/layout/MoreNavigation";
import { NavLink } from "react-router-dom";
import { cn } from "@/utils/cn";
import {
  BanknotesIcon,
  CreditCardIcon,
  HomeIcon,
} from "@heroicons/react/24/outline";

const AppLayout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-app-bg text-app-text">
      <Sidebar
        collapsed={isSidebarCollapsed}
        mobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        onToggleCollapsed={() =>
          setIsSidebarCollapsed((currentCollapsed) => !currentCollapsed)
        }
      />

      {isMobileSidebarOpen && (
        <button
          type="button"
          aria-label="Fechar sidebar"
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-app-text/45 md:hidden"
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-20 shrink-0 items-center justify-between border-b border-app-border bg-surface px-4 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(true)}
              aria-label="Abrir sidebar"
              className="flex size-11 shrink-0 items-center justify-center rounded-full text-app-text transition-colors hover:bg-app-bg md:hidden"
            >
              <Bars3Icon className="size-5" />
            </button>
          </div>
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-1 md:flex lg:hidden"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                cn(
                  "flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-app-text-secondary transition-colors hover:bg-app-bg",
                  isActive && "bg-olive-soft font-semibold text-olive-ink",
                )
              }
            >
              <HomeIcon className="size-5" aria-hidden="true" />
              Mês
            </NavLink>
            <NavLink
              to="/transacoes"
              className={({ isActive }) =>
                cn(
                  "flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-app-text-secondary transition-colors hover:bg-app-bg",
                  isActive && "bg-olive-soft font-semibold text-olive-ink",
                )
              }
            >
              <BanknotesIcon className="size-5" aria-hidden="true" />
              Lançamentos
            </NavLink>
            <NavLink
              to="/cartoes"
              className={({ isActive }) =>
                cn(
                  "flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-app-text-secondary transition-colors hover:bg-app-bg",
                  isActive && "bg-olive-soft font-semibold text-olive-ink",
                )
              }
            >
              <CreditCardIcon className="size-5" aria-hidden="true" />
              Cartões
            </NavLink>
            <MoreNavigation />
          </nav>
          <UserMenu />
        </header>
        <main className="app-main mx-auto w-full flex-1">
          <Outlet />
        </main>
      </div>
      <nav
        aria-label="Navegação principal"
        className="bottom-nav fixed inset-x-0 bottom-0 z-40 flex items-center border-t border-app-border bg-surface px-3 md:hidden"
      >
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            cn(
              "flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-full text-xs font-medium text-app-text-secondary",
              isActive && "font-semibold text-olive-ink",
            )
          }
        >
          <HomeIcon className="size-5" aria-hidden="true" />
          Mês
        </NavLink>
        <NavLink
          to="/transacoes"
          className={({ isActive }) =>
            cn(
              "flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-full text-xs font-medium text-app-text-secondary",
              isActive && "font-semibold text-olive-ink",
            )
          }
        >
          <BanknotesIcon className="size-5" aria-hidden="true" />
          Lançamentos
        </NavLink>
        <NavLink
          to="/cartoes"
          className={({ isActive }) =>
            cn(
              "flex min-h-11 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-full text-xs font-medium text-app-text-secondary",
              isActive && "font-semibold text-olive-ink",
            )
          }
        >
          <CreditCardIcon className="size-5" aria-hidden="true" />
          Cartões
        </NavLink>
        <MoreNavigation mobile />
      </nav>
    </div>
  );
};

export default AppLayout;
