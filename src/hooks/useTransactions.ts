import useSWR from "swr";
import { keys } from "@/api/keys";
import { type Transaction } from "@/types/api";
import { useBalance } from "./useBalance";

// Sem periodId, usa o período atual.
export const useTransactions = (selectedPeriodId?: string) => {
  const balance = useBalance();
  const periodId = selectedPeriodId ?? balance.data?.periodId;

  const {
    data,
    error: transactionsError,
    isLoading: isTransactionsLoading,
    mutate,
  } = useSWR<Transaction[]>(periodId ? keys.transactions(periodId) : null);

  return {
    data,
    error: balance.error ?? transactionsError,
    isLoading: balance.isLoading || (!!periodId && isTransactionsLoading),
    mutate: async () => {
      await Promise.all([balance.mutate(), mutate()]);
    },
    periodId,
    balanceReport: balance.data,
    hasNoPeriod: balance.hasNoPeriod,
  };
};
