import useSWR from "swr";
import { keys } from "@/api/keys";
import { type AsideExpense } from "@/pages/AsideExpenses/types";

export const useAsideExpenses = () => {
  return useSWR<AsideExpense[]>(keys.asideExpenses);
};
