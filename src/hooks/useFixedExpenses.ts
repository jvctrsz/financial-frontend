import useSWR from "swr";
import { keys } from "@/api/keys";
import { type FixedExpense } from "@/pages/FixedExpenses/types";

export const useFixedExpenses = () => {
  return useSWR<FixedExpense[]>(keys.fixedExpenses);
};
