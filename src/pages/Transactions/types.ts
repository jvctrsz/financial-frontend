import { type TransactionType } from "@/types/api";

export interface TransactionFormValues {
  type: TransactionType;
  amount: string;
  description: string;
  transactionDate: string;
  categoryId: string;
  cardId: string;
}
