import api from "./client";
import { type InstallmentExpense } from "@/types/api";

export interface InstallmentExpensePayload {
  description: string;
  totalAmount: number;
  installmentAmount: number;
  totalInstallments: number;
  startMonth: string;
  categoryId: string;
  cardId?: string | null;
}

export const createInstallmentExpense = async (
  payload: InstallmentExpensePayload,
) => {
  const { data } = await api.post<InstallmentExpense>(
    "/installment-expenses",
    payload,
  );
  return data;
};

export const getInstallmentExpenses = async () => {
  const { data } = await api.get<InstallmentExpense[]>(
    "/installment-expenses",
  );
  return data;
};

export const deleteInstallmentExpense = async (id: string) => {
  const { data } = await api.delete<InstallmentExpense>(
    `/installment-expenses/${id}`,
  );
  return data;
};
