import {
  ChevronDownIcon,
  PlusIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from "@headlessui/react";
import { Button } from "@/components/ui";
import { type Category, type CategoryTreeNode } from "@/types/api";
import { cn } from "@/utils/cn";

interface CategoryRowProps {
  category: CategoryTreeNode;
  onAddSubcategory: (category: CategoryTreeNode) => void;
  onDelete: (category: Category) => void;
}

const CategoryRow = ({
  category,
  onAddSubcategory,
  onDelete,
}: CategoryRowProps) => {
  const hasChildren = category.children.length > 0;
  const deleteTitle = hasChildren
    ? "Remova as subcategorias antes de excluir esta categoria."
    : "Excluir categoria";

  return (
    <Disclosure as="article" className="border-b border-app-border last:border-b-0">
      {({ open }) => (
        <>
          <div className="flex flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
            <DisclosureButton className="flex items-center gap-3 text-left">
              <ChevronDownIcon
                className={cn(
                  "size-4 shrink-0 text-app-text-secondary transition-transform",
                  open && "rotate-180",
                  !hasChildren && "opacity-35",
                )}
              />
              <span className="font-semibold text-app-text">{category.name}</span>
            </DisclosureButton>

            <div className="flex flex-wrap gap-2 md:justify-end">
              <Button
                type="button"
                color="transparent"
                colorType="secondary"
                onClick={() => onAddSubcategory(category)}
              >
                <PlusIcon className="size-4" />
                Adicionar subcategoria
              </Button>
              <Button
                type="button"
                color="red"
                colorType="secondary"
                disabled={hasChildren}
                title={deleteTitle}
                onClick={() => onDelete(category)}
              >
                <TrashIcon className="size-4" />
                Excluir
              </Button>
            </div>
          </div>

          {hasChildren && (
            <DisclosurePanel className="flex flex-col gap-1 pb-4 pl-7">
              {category.children.map((subcategory) => (
                <div
                  key={subcategory.id}
                  className="flex flex-col gap-2 py-2 md:flex-row md:items-center md:justify-between"
                >
                  <span className="text-sm font-medium text-app-text">
                    {subcategory.name}
                  </span>
                  <Button
                    type="button"
                    color="red"
                    colorType="secondary"
                    title="Excluir subcategoria"
                    onClick={() => onDelete(subcategory)}
                  >
                    <TrashIcon className="size-4" />
                    Excluir
                  </Button>
                </div>
              ))}
            </DisclosurePanel>
          )}
        </>
      )}
    </Disclosure>
  );
};

export default CategoryRow;
