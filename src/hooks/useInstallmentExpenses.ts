import useSWR from "swr";
import { type InstallmentExpense } from "@/types/api";

export const useInstallmentExpenses = () => {
  return useSWR<InstallmentExpense[]>("/installment-expenses");
};
