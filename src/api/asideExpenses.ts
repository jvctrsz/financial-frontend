import api from "./client";
import {
  type AsideExpense,
  type CreateAsideExpensePayload,
} from "@/pages/AsideExpenses/types";

export const createAsideExpense = async (
  payload: CreateAsideExpensePayload,
) => {
  const { data } = await api.post<AsideExpense>("/aside-expenses", payload);
  return data;
};

export const deleteAsideExpense = async (id: string) => {
  const { data } = await api.delete<AsideExpense>(`/aside-expenses/${id}`);
  return data;
};

export const finishAsideExpense = async (id: string, endMonth?: string) => {
  const { data } = await api.patch<AsideExpense>(
    `/aside-expenses/${id}/finish`,
    { endMonth },
  );
  return data;
};
