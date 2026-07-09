import api from "./client";
import {
  type CreateFixedExpensePayload,
  type FixedExpense,
} from "@/pages/FixedExpenses/types";

export const createFixedExpense = async (
  payload: CreateFixedExpensePayload,
) => {
  const { data } = await api.post<FixedExpense>("/fixed-expenses", payload);
  return data;
};

export const listFixedExpenses = async () => {
  const { data } = await api.get<FixedExpense[]>("/fixed-expenses");
  return data;
};

export const deleteFixedExpense = async (id: string) => {
  const { data } = await api.delete<FixedExpense>(`/fixed-expenses/${id}`);
  return data;
};
