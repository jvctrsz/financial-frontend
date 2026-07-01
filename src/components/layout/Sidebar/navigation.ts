import { BanknotesIcon, HomeIcon } from "@heroicons/react/24/outline";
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
];
