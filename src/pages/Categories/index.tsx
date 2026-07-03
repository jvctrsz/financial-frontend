import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { deleteCategory } from "@/api/categories";
import { AutoModal, Button, ConfirmModal, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { type ConfirmModalRef } from "@/components/ui/ConfirmModal/types";
import { useCategories } from "@/hooks/useCategories";
import { type Category, type CategoryTreeNode } from "@/types/api";
import treatGenericError from "@/utils/treatGenericError";
import AddCategory from "./AddCategory";
import CategoryList from "./CategoryList";

const CategoriesPage = () => {
  const addCategoryRef = useRef<AutoModalRef>(null);
  const confirmRef = useRef<ConfirmModalRef<string>>(null);
  const { data: categories = [], error, isLoading, mutate } = useCategories();

  const handleAddSubcategory = (category: CategoryTreeNode) => {
    addCategoryRef.current?.show({ parentId: category.id });
  };

  const handleConfirmRemove = async (categoryName: string) => {
    const rootCategory = categories.find(
      (category) => category.name === categoryName,
    );
    const childCategory = categories
      .flatMap((category) => category.children)
      .find((category) => category.name === categoryName);
    const category = rootCategory ?? childCategory;

    if (!category) return;

    try {
      await deleteCategory(category.id);
      toast.success("Categoria excluída com sucesso.");
      await mutate();
    } catch (error) {
      treatGenericError(error);
    }
  };

  return (
    <Panel
      title="Categorias"
      subtitle="Organize categorias e subcategorias usadas para classificar suas movimentações."
      actions={
        <Button type="button" onClick={() => addCategoryRef.current?.show()}>
          <PlusIcon className="size-4" />
          Nova categoria
        </Button>
      }
      isLoading={isLoading}
      hasError={!!error}
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col"
    >
      {categories.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-10 text-center text-sm text-app-text-secondary">
          Nenhuma categoria cadastrada.
        </p>
      )}

      {categories.length > 0 && (
        <CategoryList
          categories={categories}
          onAddSubcategory={handleAddSubcategory}
          onDelete={(category: Category) =>
            confirmRef.current?.show(category.name)
          }
        />
      )}

      <AutoModal ref={addCategoryRef}>
        <AddCategory mutate={mutate} />
      </AutoModal>
      <ConfirmModal
        ref={confirmRef}
        title="Excluir categoria"
        description="Deseja realmente excluir a categoria <strong>[VALUE]</strong>? Esta ação não pode ser desfeita."
        confirmLabel="Excluir"
        onConfirm={handleConfirmRemove}
      />
    </Panel>
  );
};

export default CategoriesPage;
