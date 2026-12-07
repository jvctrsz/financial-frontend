import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { deleteCategory } from "@/api/categories";
import PageHeader from "@/components/domain/PageHeader/PageHeader";
import EmptyState from "@/components/domain/EmptyState/EmptyState";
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
      surface={false}
      isLoading={isLoading}
      hasError={!!error}
      onRetry={() => void mutate()}
      wrapperClassName="max-w-none p-0"
      className="flex flex-col gap-8"
    >
      <PageHeader
        title="Categorias"
        subtitle="Organize suas movimentações por categoria."
        actions={
          <Button type="button" className="bg-ink text-white hover:bg-ink-strong" onClick={() => addCategoryRef.current?.show()}>
            <PlusIcon className="size-4" aria-hidden="true" />
            Nova categoria
          </Button>
        }
      />

      {categories.length === 0 && (
        <EmptyState
          title="Nenhuma categoria cadastrada."
          message="Adicione uma categoria para classificar suas movimentações."
        />
      )}

      {categories.length > 0 && (
        <CategoryList
          categories={categories}
          onAddSubcategory={handleAddSubcategory}
          onDelete={(category: Pick<Category, "id" | "name">) =>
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
