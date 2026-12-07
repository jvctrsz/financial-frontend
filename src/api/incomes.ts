import api from "./client";
import {
  type CreateIncomePayload,
  type Income,
} from "@/pages/Incomes/types";

export const createIncome = async (payload: CreateIncomePayload) => {
  const { data } = await api.post<Income>("/incomes", payload);
  return data;
};

export const deleteIncome = async (id: string) => {
  const { data } = await api.delete<Income>(`/incomes/${id}`);
  return data;
};
