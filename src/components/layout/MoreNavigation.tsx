import {
  ArchiveBoxIcon,
  ArrowRightStartOnRectangleIcon,
  CalendarDaysIcon,
  ChartBarSquareIcon,
  CurrencyDollarIcon,
  RectangleStackIcon,
  TagIcon,
  UserIcon,
  WalletIcon,
} from "@heroicons/react/24/outline";
import { PlusIcon } from "@heroicons/react/24/outline";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { logout } from "@/api/auth";
import { unauthenticUser } from "@/atoms/auth";
import treatGenericError from "@/utils/treatGenericError";
import { cn } from "@/utils/cn";

const MORE_LINKS = [
  { label: "Categorias", path: "/categorias", icon: TagIcon },
  {
    label: "Gastos parcelados",
    path: "/gastos-parcelados",
    icon: RectangleStackIcon,
  },
  { label: "Gastos fixos", path: "/gastos-fixos", icon: CalendarDaysIcon },
  { label: "Gastos à parte", path: "/gastos-a-parte", icon: ArchiveBoxIcon },
  { label: "Entradas", path: "/entradas", icon: WalletIcon },
  { label: "Salários", path: "/salarios", icon: CurrencyDollarIcon },
  { label: "Relatórios", path: "/relatorios", icon: ChartBarSquareIcon },
];

interface MoreNavigationProps {
  mobile?: boolean;
}

const MoreNavigation = ({ mobile = false }: MoreNavigationProps) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      treatGenericError(error);
    } finally {
      unauthenticUser();
      navigate("/login", { replace: true });
    }
  };

  return (
    <Popover className={cn("relative", mobile && "flex-1")}>
      <PopoverButton
        className={cn(
          "flex min-h-11 min-w-0 w-full items-center justify-center rounded-full border-0 bg-transparent px-3 font-medium text-app-text-secondary transition-colors hover:bg-app-bg data-open:text-olive-ink",
          mobile ? "flex-col gap-1 text-xs" : "gap-2 text-sm",
        )}
      >
        <PlusIcon className="size-5" aria-hidden="true" />
        <span>Mais</span>
      </PopoverButton>
      <PopoverPanel
        anchor={mobile ? "bottom" : "bottom end"}
        className="z-50 mb-3 w-64 rounded-xl border border-app-border bg-surface p-2 shadow-overlay"
      >
        <nav aria-label="Outras áreas" className="flex flex-col gap-1">
          {MORE_LINKS.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                cn(
                  "flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-app-text-secondary transition-colors hover:bg-app-bg hover:text-app-text",
                  isActive && "bg-olive-soft font-semibold text-olive-ink",
                )
              }
            >
              <Icon className="size-5" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
          <div className="my-1 h-px bg-app-border" />
          <Link
            to="/perfil"
            className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium text-app-text-secondary transition-colors hover:bg-app-bg hover:text-app-text"
          >
            <UserIcon className="size-5" aria-hidden="true" />
            Perfil
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-left text-sm font-medium text-danger transition-colors hover:bg-danger-soft"
          >
            <ArrowRightStartOnRectangleIcon
              className="size-5"
              aria-hidden="true"
            />
            Sair
          </button>
        </nav>
      </PopoverPanel>
    </Popover>
  );
};

export default MoreNavigation;
