import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { cn } from "@/utils/cn";
import { type NavItem } from "./types";

interface SidebarNavItemProps {
  navItem: NavItem;
  collapsed: boolean;
  depth?: number;
  onNavigate: () => void;
}

const SidebarNavItem = ({
  navItem,
  collapsed,
  depth = 0,
  onNavigate,
}: SidebarNavItemProps) => {
  const location = useLocation();
  const childNavItems = navItem.children;
  const hasChildren = !!childNavItems;
  const Icon = navItem.icon;

  const childIsActive =
    hasChildren &&
    childNavItems.some((childNavItem) => {
      if (location.pathname === childNavItem.path) return true;
      return location.pathname.startsWith(`${childNavItem.path}/`);
    });

  const [open, setOpen] = useState(childIsActive);

  if (hasChildren) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen((currentOpen) => !currentOpen)}
          className={cn(
            "group relative flex w-full items-center gap-3 overflow-visible rounded-xl border-0 bg-transparent px-3.5 py-3 text-left text-sm font-medium text-app-text-secondary transition-colors hover:bg-app-bg hover:text-app-text",
            childIsActive && "bg-primary-soft font-semibold text-primary",
            collapsed && "justify-center px-0 md:px-0",
            !collapsed && depth > 0 && "pl-8",
          )}
        >
          <Icon className="size-5 shrink-0" />
          <span className={cn("md:inline", collapsed && "md:hidden")}>
            {navItem.label}
          </span>
          <ChevronDownIcon
            className={cn(
              "ml-auto size-4 transition-transform md:block",
              open && "rotate-180",
              collapsed && "md:hidden",
            )}
          />
          {collapsed && (
            <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 hidden -translate-y-1/2 whitespace-nowrap rounded-lg bg-app-text px-2.5 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity md:group-hover:block md:group-hover:opacity-100">
              {navItem.label}
            </span>
          )}
        </button>

        {open && (
          <div
            className={cn(
              "mt-1 flex flex-col gap-0.5",
              collapsed && "md:hidden",
            )}
          >
            {childNavItems.map((childNavItem) => (
              <SidebarNavItem
                key={childNavItem.path}
                navItem={childNavItem}
                collapsed={collapsed}
                depth={depth + 1}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <NavLink
      to={navItem.path}
      end={navItem.path === "/"}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "group relative flex w-full items-center gap-3 overflow-visible rounded-xl px-3.5 py-3 text-sm font-medium text-app-text-secondary transition-colors hover:bg-app-bg hover:text-app-text",
          isActive && "bg-primary-soft font-semibold text-primary",
          collapsed && "justify-center px-0 md:px-0",
          !collapsed && depth > 0 && "pl-8",
        )
      }
    >
      <Icon className="size-5 shrink-0" />
      <span className={cn("md:inline", collapsed && "md:hidden")}>
        {navItem.label}
      </span>
      {depth > 0 && !collapsed && (
        <ChevronRightIcon className="ml-auto size-3.5 text-app-text-secondary" />
      )}
      {collapsed && (
        <span className="pointer-events-none absolute left-full top-1/2 z-50 ml-3 hidden -translate-y-1/2 whitespace-nowrap rounded-lg bg-app-text px-2.5 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity md:group-hover:block md:group-hover:opacity-100">
          {navItem.label}
        </span>
      )}
    </NavLink>
  );
};

export default SidebarNavItem;
