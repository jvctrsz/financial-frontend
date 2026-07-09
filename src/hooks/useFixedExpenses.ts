import useSWR from "swr";
import { type FixedExpense } from "@/pages/FixedExpenses/types";

export const useFixedExpenses = () => {
  return useSWR<FixedExpense[]>("/fixed-expenses");
};
