import useSWR from "swr";
import { keys } from "@/api/keys";
import { type BalanceReport, type Transaction } from "@/types/api";

export const useTransactions = () => {
  const {
    data: balanceReport,
    error: balanceError,
    isLoading: isBalanceLoading,
  } = useSWR<BalanceReport>(keys.balance);

  const periodId = balanceReport?.periodId ?? null;

  const {
    data,
    error: transactionsError,
    isLoading: isTransactionsLoading,
    mutate,
  } = useSWR<Transaction[]>(
    periodId ? keys.transactions(periodId) : null,
  );

  return {
    data,
    error: balanceError ?? transactionsError,
    isLoading: isBalanceLoading || (!!periodId && isTransactionsLoading),
    mutate,
    periodId,
    balanceReport,
  };
};
