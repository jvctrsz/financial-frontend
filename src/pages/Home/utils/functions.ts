import { type SelectOption } from "@/components/ui/Select";
import { type Card, type Transaction } from "@/types/api";

export interface HomeCategorySummary {
  name: string;
  total: number;
  percentage: number;
}

export const getTransactionAmountTotal = (transactions: Transaction[]) => {
  return transactions.reduce(
    (total, transaction) => total + Number(transaction.amount),
    0,
  );
};

export const getDefaultCard = (cards: Card[]) => {
  return cards.find((card) => card.isDefault);
};

export const getRecentTransactions = (
  transactions: Transaction[],
  limit = 4,
) => {
  return [...transactions]
    .sort((firstTransaction, secondTransaction) => {
      const firstDate = new Date(
        firstTransaction.transactionDate ?? firstTransaction.createdAt,
      ).getTime();
      const secondDate = new Date(
        secondTransaction.transactionDate ?? secondTransaction.createdAt,
      ).getTime();

      return secondDate - firstDate;
    })
    .slice(0, limit);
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
          (totals[categoryName] ?? 0) + Number(transaction.amount),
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
