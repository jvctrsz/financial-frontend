import { format, isSameDay, subDays } from "date-fns";
import { ptBR } from "date-fns/locale";
import type { Transaction } from "@/types/api";
import { parseDateOnly } from "@/utils/date";

export interface TransactionDateGroup {
  key: string;
  label: string;
  transactions: Transaction[];
}

// Nome vem da própria transação: categoria excluída continua aparecendo no histórico.
export const getTransactionCategoryLabel = ({ category }: Transaction) =>
  category.parent ? `${category.parent.name} / ${category.name}` : category.name;

export const sortTransactionsByDate = (transactions: Transaction[]) => {
  return [...transactions].sort(
    (first, second) =>
      parseDateOnly(second.transactionDate).getTime() -
      parseDateOnly(first.transactionDate).getTime(),
  );
};

const formatGroupLabel = (date: Date, referenceDate: Date) => {
  if (isSameDay(date, referenceDate)) return "HOJE";
  if (isSameDay(date, subDays(referenceDate, 1))) return "ONTEM";

  return format(date, "dd MMM", { locale: ptBR }).toUpperCase();
};

export const groupTransactionsByDate = (
  transactions: Transaction[],
  referenceDate = new Date(),
): TransactionDateGroup[] => {
  const groups = new Map<string, TransactionDateGroup>();
  const sortedTransactions = sortTransactionsByDate(transactions);

  for (const transaction of sortedTransactions) {
    const date = parseDateOnly(transaction.transactionDate);
    const key = format(date, "yyyy-MM-dd");
    const group = groups.get(key);

    if (group) {
      group.transactions.push(transaction);
      continue;
    }

    groups.set(key, {
      key,
      label: formatGroupLabel(date, referenceDate),
      transactions: [transaction],
    });
  }

  return [...groups.values()];
};
