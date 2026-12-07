import { sumMoney } from "@/utils/currency";
import { type SelectOption } from "@/components/ui/Select";
import { type Transaction } from "@/types/api";
import { type TransactionTypeMap } from "./types";

export const TRANSACTION_TYPE_LABEL: TransactionTypeMap<string> = {
  CREDIT: "Crédito",
  DEBIT: "Débito",
  PIX: "PIX",
};

export const TRANSACTION_TYPE_OPTIONS: SelectOption[] = Object.entries(
  TRANSACTION_TYPE_LABEL,
).map(([value, label]) => ({
  value,
  label,
}));

export const getTransactionAmountTotal = (transactions: Transaction[]) => {
  return sumMoney(transactions.map((transaction) => transaction.amount));
};

