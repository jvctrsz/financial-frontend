import useSWR from "swr";
import { type Income } from "@/pages/Incomes/types";

export const useIncomes = (month: string) => {
  return useSWR<Income[]>(`/incomes?month=${month}`);
};
