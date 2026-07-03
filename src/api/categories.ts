import api from "./client";
import { type Category } from "@/types/api";

export interface CategoryPayload {
  name: string;
  parentId?: string;
}

export const createCategory = async (payload: CategoryPayload) => {
  const { data } = await api.post<Category>("/categories", payload);
  return data;
};

export const deleteCategory = async (id: string) => {
  await api.delete(`/categories/${id}`);
};
