import {
  ArrowRightStartOnRectangleIcon,
  ChevronRightIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { cn } from "@/utils/cn";
import { NAVIGATION } from "./navigation";
import SidebarNavItem from "./SidebarNavItem";

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onToggleCollapsed: () => void;
}

const Sidebar = ({
  collapsed,
  mobileOpen,
  onCloseMobile,
  onToggleCollapsed,
}: SidebarProps) => {
  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex h-screen w-72 shrink-0 -translate-x-full flex-col border-r border-app-border bg-surface shadow-card transition-transform duration-200 lg:sticky lg:top-0 lg:z-40 lg:translate-x-0 lg:shadow-none",
        mobileOpen && "translate-x-0",
        collapsed ? "lg:w-20" : "lg:w-54",
      )}
    >
      <div
        className={cn(
          "flex h-20 items-center justify-between border-b border-app-border px-5",
          collapsed && "lg:justify-center lg:px-0",
        )}
      >
        <Link
          to="/"
          onClick={onCloseMobile}
          className="flex items-center gap-2.5 overflow-hidden font-bold text-primary"
        >
          <span
            className={cn(
              "whitespace-nowrap text-xl font-extrabold",
              collapsed && "lg:hidden",
            )}
          >
            Zaimu
          </span>
        </Link>

        <button
          type="button"
          onClick={onToggleCollapsed}
          aria-label={collapsed ? "Expandir sidebar" : "Colapsar sidebar"}
          className={cn(
            "hidden size-8 shrink-0 items-center justify-center rounded-lg bg-app-bg text-app-text-secondary transition-colors hover:bg-primary-soft hover:text-primary lg:flex",
            collapsed &&
              "absolute right-0 translate-x-1/2 border border-app-border bg-surface shadow-card",
          )}
        >
          <ChevronRightIcon
            className={cn("size-4", collapsed ? "" : "rotate-180")}
          />
        </button>
      </div>

      <nav
        aria-label="Navegação principal"
        className="flex flex-1 flex-col gap-0.5 overflow-y-auto overflow-x-hidden px-3 py-4"
      >
        {NAVIGATION.map((navItem) => (
          <SidebarNavItem
            key={navItem.label}
            navItem={navItem}
            collapsed={collapsed}
            onNavigate={onCloseMobile}
          />
        ))}
      </nav>

      <div className="border-t border-app-border px-3 py-3">
        <Link
          to="/login"
          onClick={onCloseMobile}
          className={cn(
            "group relative flex w-full items-center gap-3 overflow-visible rounded-xl px-3.5 py-3 text-sm font-medium text-app-text-secondary transition-colors hover:bg-app-bg hover:text-app-text",
            collapsed && "justify-center px-0 lg:px-0",
          )}
        >
          <ArrowRightStartOnRectangleIcon className="size-5 shrink-0" />
          <span className={cn("lg:inline", collapsed && "lg:hidden")}>
            Sair
          </span>
          {collapsed && (
            <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 hidden -translate-y-1/2 whitespace-nowrap rounded-lg bg-app-text px-2.5 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity lg:group-hover:block lg:group-hover:opacity-100">
              Sair
            </span>
          )}
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
