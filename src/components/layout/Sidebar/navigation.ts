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
import { type NavItem } from "./types";

export const NAVIGATION: NavItem[] = [
  {
    label: "Início",
    icon: HomeIcon,
    path: "/",
  },
  {
    label: "Transações",
    icon: BanknotesIcon,
    path: "/transacoes",
  },
  {
    label: "Cartões",
    icon: CreditCardIcon,
    path: "/cartoes",
  },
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
