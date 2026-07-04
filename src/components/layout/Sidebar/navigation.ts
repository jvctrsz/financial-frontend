import {
  BanknotesIcon,
  CreditCardIcon,
  HomeIcon,
  CurrencyDollarIcon,
  RectangleStackIcon,
  TagIcon,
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
    label: "Salários",
    icon: CurrencyDollarIcon,
    path: "/salarios",
  },
];
