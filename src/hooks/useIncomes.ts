import useSWR from "swr";
import { keys } from "@/api/keys";
import { type Income } from "@/pages/Incomes/types";

export const useIncomes = (month: string) => {
  return useSWR<Income[]>(keys.incomes(month));
};
