import useSWR from "swr";
import { type CategoryTreeNode } from "@/types/api";

export const useCategories = () => {
  return useSWR<CategoryTreeNode[]>("/categories");
};
