import {
  BanknotesIcon,
  CreditCardIcon,
  HomeIcon,
  CurrencyDollarIcon,
  CalendarDaysIcon,
  RectangleStackIcon,
  TagIcon,
  WalletIcon,
  ArchiveBoxIcon,
  ChartBarSquareIcon,
} from "@heroicons/react/24/outline";
import { type NavItem, type NavLeaf } from "./types";

// Atalhos fixos no cabeçalho (tablet) e na barra inferior (celular).
export const PRIMARY_NAVIGATION: NavLeaf[] = [
  {
    label: "Mês",
    icon: HomeIcon,
    path: "/",
  },
  {
    label: "Lançamentos",
    icon: BanknotesIcon,
    path: "/transacoes",
  },
  {
    label: "Cartões",
    icon: CreditCardIcon,
    path: "/cartoes",
  },
];

// Restante, no menu "Mais".
export const MORE_NAVIGATION: NavLeaf[] = [
  {
    label: "Categorias",
    icon: TagIcon,
    path: "/categorias",
  },
  {
    label: "Gastos parcelados",
    icon: RectangleStackIcon,
    path: "/gastos-parcelados",
  },
  {
    label: "Gastos fixos",
    icon: CalendarDaysIcon,
    path: "/gastos-fixos",
  },
  {
    label: "Gastos à parte",
    icon: ArchiveBoxIcon,
    path: "/gastos-a-parte",
  },
  {
    label: "Entradas",
    icon: WalletIcon,
    path: "/entradas",
  },
  {
    label: "Salários",
    icon: CurrencyDollarIcon,
    path: "/salarios",
  },
  {
    label: "Relatórios",
    icon: ChartBarSquareIcon,
    path: "/relatorios",
  },
];

export const NAVIGATION: NavItem[] = [
  ...PRIMARY_NAVIGATION,
  ...MORE_NAVIGATION,
];
