import api from "./client";
import {
  type CreateIncomePayload,
  type Income,
} from "@/pages/Incomes/types";
import treatGenericError from "@/utils/treatGenericError";

export const createIncome = async (payload: CreateIncomePayload) => {
  try {
    const { data } = await api.post<Income>("/incomes", payload);
    return data;
  } catch (error) {
    treatGenericError(error);
    throw error;
  }
};

export const getIncomesByMonth = async (month: string) => {
  try {
    const { data } = await api.get<Income[]>(`/incomes?month=${month}`);
    return data;
  } catch (error) {
    treatGenericError(error);
    throw error;
  }
};

export const deleteIncome = async (id: string) => {
  try {
    const { data } = await api.delete<Income>(`/incomes/${id}`);
    return data;
  } catch (error) {
    treatGenericError(error);
    throw error;
  }
};
