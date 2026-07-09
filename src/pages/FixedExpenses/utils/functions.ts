import { type Transaction } from "@/types/api";

export const getTransactionByFixedExpenseId = (
  transactions: Transaction[],
  fixedExpenseId: string,
) => {
  return transactions.find(
    (transaction) => transaction.fixedExpenseId === fixedExpenseId,
  );
};
