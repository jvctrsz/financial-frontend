import api from "./client";
import {
  type AsideExpense,
  type CreateAsideExpensePayload,
} from "@/pages/AsideExpenses/types";
import treatGenericError from "@/utils/treatGenericError";

export const createAsideExpense = async (
  payload: CreateAsideExpensePayload,
) => {
  try {
    const { data } = await api.post<AsideExpense>("/aside-expenses", payload);
    return data;
  } catch (error) {
    treatGenericError(error);
    throw error;
  }
};

export const listAsideExpenses = async () => {
  try {
    const { data } = await api.get<AsideExpense[]>("/aside-expenses");
    return data;
  } catch (error) {
    treatGenericError(error);
    throw error;
  }
};

export const deleteAsideExpense = async (id: string) => {
  try {
    const { data } = await api.delete<AsideExpense>(`/aside-expenses/${id}`);
    return data;
  } catch (error) {
    treatGenericError(error);
    throw error;
  }
};

export const finishAsideExpense = async (id: string) => {
  try {
    const { data } = await api.patch<AsideExpense>(
      `/aside-expenses/${id}/finish`,
    );
    return data;
  } catch (error) {
    treatGenericError(error);
    throw error;
  }
};
