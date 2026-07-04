import {
  BanknotesIcon,
  CreditCardIcon,
  HomeIcon,
  CurrencyDollarIcon,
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
    path: "/transactions",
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
    label: "Salários",
    icon: CurrencyDollarIcon,
    path: "/salarios",
  },
];
