import { type Transaction } from "@/types/api";
import { sortTransactionsByDate } from "@/utils/transactions";

export const getRecentTransactions = (
  transactions: Transaction[],
  limit = 4,
) => {
  return sortTransactionsByDate(transactions).slice(0, limit);
};
