import useSWR from "swr";
import { type AsideExpense } from "@/pages/AsideExpenses/types";

export const useAsideExpenses = () => {
  return useSWR<AsideExpense[]>("/aside-expenses");
};
