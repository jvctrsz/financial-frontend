import {
  BanknotesIcon,
  CreditCardIcon,
  HomeIcon,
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
];
