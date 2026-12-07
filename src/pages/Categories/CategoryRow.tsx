import { ChevronDownIcon, PlusIcon } from "@heroicons/react/24/outline";
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { Button, IconButton } from "@/components/ui";
import { type Category, type CategoryTreeNode } from "@/types/api";
import { cn } from "@/utils/cn";

interface CategoryRowProps {
  category: CategoryTreeNode;
  onAddSubcategory: (category: CategoryTreeNode) => void;
  onDelete: (category: Pick<Category, "id" | "name">) => void;
}

const CategoryRow = ({ category, onAddSubcategory, onDelete }: CategoryRowProps) => {
  const hasChildren = category.children.length > 0;
  const preview = hasChildren
    ? category.children.map((child) => child.name).join(" · ")
    : "Sem subcategorias";

  return (
    <Disclosure as="li" className="border-b border-border last:border-b-0">
      {({ open }) => (
        <>
          <DisclosureButton className="group flex w-full min-w-0 items-center justify-between gap-4 rounded-lg px-4 py-4 text-left transition-colors hover:bg-surface-muted">
            <span className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="break-words text-lg font-semibold text-ink">
                {category.name}
              </span>
              <span className="truncate text-sm text-text-secondary">{preview}</span>
            </span>
            <ChevronDownIcon
              aria-hidden="true"
              className={cn("size-5 shrink-0 text-text-secondary transition-transform", open && "rotate-180")}
            />
          </DisclosureButton>
          <DisclosurePanel className="flex flex-col gap-4 px-4 pb-4">
            {hasChildren && (
              <ul className="m-0 flex list-none flex-col p-0">
                {category.children.map((subcategory) => (
                  <li key={subcategory.id} className="flex items-center justify-between gap-4 border-b border-border py-4 last:border-b-0">
                    <span className="min-w-0 break-words text-sm text-ink">{subcategory.name}</span>
                    <IconButton
                      name="remove"
                      aria-label={`Excluir subcategoria ${subcategory.name}`}
                      title={`Excluir ${subcategory.name}`}
                      className="shrink-0 bg-transparent text-text-secondary hover:bg-danger-soft hover:text-danger"
                      onClick={() => onDelete(subcategory)}
                    />
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Button
                color="transparent"
                className="text-olive-ink hover:bg-olive-soft"
                aria-label={`Adicionar subcategoria em ${category.name}`}
                onClick={() => onAddSubcategory(category)}
              >
                <PlusIcon className="size-4 shrink-0" aria-hidden="true" />
                Adicionar subcategoria
              </Button>
              {!hasChildren && (
                <Button
                  color="transparent"
                  className="text-text-secondary hover:bg-danger-soft hover:text-danger"
                  aria-label={`Excluir categoria ${category.name}`}
                  onClick={() => onDelete(category)}
                >
                  Excluir categoria
                </Button>
              )}
            </div>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
};

export default CategoryRow;
