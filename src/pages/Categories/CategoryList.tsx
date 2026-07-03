import { type Category, type CategoryTreeNode } from "@/types/api";
import CategoryRow from "./CategoryRow";

interface CategoryListProps {
  categories: CategoryTreeNode[];
  onAddSubcategory: (category: CategoryTreeNode) => void;
  onDelete: (category: Category) => void;
}

const CategoryList = ({
  categories,
  onAddSubcategory,
  onDelete,
}: CategoryListProps) => {
  return (
    <div className="flex flex-col">
      {categories.map((category) => (
        <CategoryRow
          key={category.id}
          category={category}
          onAddSubcategory={onAddSubcategory}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default CategoryList;
