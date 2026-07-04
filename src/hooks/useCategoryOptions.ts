import { type SelectOption } from "@/components/ui/Select";
import { useCategories } from "./useCategories";

export const useCategoryOptions = () => {
  const categories = useCategories();

  const options: SelectOption[] = (categories.data ?? []).flatMap((category) =>
    category.children.map((childCategory) => ({
      value: childCategory.id,
      label: `${category.name} / ${childCategory.name}`,
    })),
  );

  return {
    ...categories,
    options,
  };
};
