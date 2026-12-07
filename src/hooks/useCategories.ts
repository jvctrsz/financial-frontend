import useSWR from "swr";
import { keys } from "@/api/keys";
import { type CategoryTreeNode } from "@/types/api";

export const useCategories = () => {
  return useSWR<CategoryTreeNode[]>(keys.categories);
};
