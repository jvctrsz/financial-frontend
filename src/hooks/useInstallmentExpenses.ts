import useSWR from "swr";
import { keys } from "@/api/keys";
import { type InstallmentExpense } from "@/types/api";

export const useInstallmentExpenses = () => {
  return useSWR<InstallmentExpense[]>(keys.installmentExpenses);
};
