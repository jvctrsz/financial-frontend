import api from "./client";
import { type Transaction, type TransactionType } from "@/types/api";

export interface TransactionPayload {
  description: string;
  amount: number;
  transactionDate: string;
  type: TransactionType;
  categoryId: string;
  cardId?: string | null;
}

export const createTransaction = async (payload: TransactionPayload) => {
  const { data } = await api.post<Transaction>("/transactions", payload);
  return data;
};

export const getTransactionsByPeriod = async (periodId: string) => {
  const { data } = await api.get<Transaction[]>("/transactions", {
    params: { periodId },
  });
  return data;
};

export const payTransaction = async (id: string) => {
  const { data } = await api.patch<Transaction>(`/transactions/${id}/pay`);
  return data;
};

export const deleteTransaction = async (id: string) => {
  const { data } = await api.delete<Transaction>(`/transactions/${id}`);
  return data;
};