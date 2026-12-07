import { type Category, type CategoryTreeNode } from "@/types/api";
import CategoryRow from "./CategoryRow";

interface CategoryListProps {
  categories: CategoryTreeNode[];
  onAddSubcategory: (category: CategoryTreeNode) => void;
  onDelete: (category: Pick<Category, "id" | "name">) => void;
}

const CategoryList = ({
  categories,
  onAddSubcategory,
  onDelete,
}: CategoryListProps) => {
  const subcategoryCount = categories.reduce(
    (total, category) => total + category.children.length,
    0,
  );

  return (
    <section aria-labelledby="category-list-title" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="category-list-title"
          className="text-sm font-medium text-text-secondary"
        >
          Suas categorias
        </h2>
        <p className="text-sm text-text-secondary">
          {categories.length} {categories.length === 1 ? "categoria" : "categorias"} · {subcategoryCount} {subcategoryCount === 1 ? "subcategoria" : "subcategorias"}
        </p>
      </div>

      <ul className="m-0 flex list-none flex-col border-y border-border p-0">
        {categories.map((category) => (
          <CategoryRow
            key={category.id}
            category={category}
            onAddSubcategory={onAddSubcategory}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  );
};

export default CategoryList;
