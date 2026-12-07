import { sumMoney } from "@/utils/currency";
import { type SelectOption } from "@/components/ui/Select";
import { type Card, type Transaction } from "@/types/api";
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

export const getCategoryLabel = (
  categoryOptions: SelectOption[],
  categoryId: string,
) => {
  return (
    categoryOptions.find(
      (categoryOption) => categoryOption.value === categoryId,
    )?.label ?? "Categoria não encontrada"
  );
};

export const getCardLabel = (cards: Card[], cardId: string | null) => {
  if (!cardId) return undefined;

  return cards.find((card) => card.id === cardId)?.name;
};
