import { sumMoney } from "@/utils/currency";
import { type SelectOption } from "@/components/ui/Select";
import { type Card, type Transaction } from "@/types/api";
import { sortTransactionsByDate } from "@/utils/transactions";

export interface HomeCategorySummary {
  name: string;
  total: number;
  percentage: number;
}

export const getTransactionAmountTotal = (transactions: Transaction[]) => {
  return sumMoney(transactions.map((transaction) => transaction.amount));
};

export const getDefaultCard = (cards: Card[]) => {
  return cards.find((card) => card.isDefault);
};

export const getRecentTransactions = (
  transactions: Transaction[],
  limit = 4,
) => {
  return sortTransactionsByDate(transactions).slice(0, limit);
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

export const getCategorySummaries = (
  transactions: Transaction[],
  categoryOptions: SelectOption[],
) => {
  const totalAmount = getTransactionAmountTotal(transactions);
  const totalsByCategory = transactions.reduce<Record<string, number>>(
    (totals, transaction) => {
      const categoryName = getCategoryLabel(
        categoryOptions,
        transaction.categoryId,
      );

      return {
        ...totals,
        [categoryName]:
          sumMoney([totals[categoryName] ?? 0, transaction.amount]),
      };
    },
    {},
  );

  return Object.entries(totalsByCategory)
    .map<HomeCategorySummary>(([name, total]) => ({
      name,
      total,
      percentage: totalAmount > 0 ? Math.round((total / totalAmount) * 100) : 0,
    }))
    .sort(
      (firstCategorySummary, secondCategorySummary) =>
        secondCategorySummary.total - firstCategorySummary.total,
    )
    .slice(0, 4);
};
