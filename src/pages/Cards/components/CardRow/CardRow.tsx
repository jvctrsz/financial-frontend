import { CreditCardIcon, StarIcon } from "@heroicons/react/24/outline";
import { IconButton } from "@/components/ui";
import type { Card } from "@/types/api";
import { cn } from "@/utils/cn";

interface CardRowProps {
  card: Card;
  onDelete: () => void;
  onEdit: (card: Card) => void;
  onSelect: (card: Card) => void;
  onSetDefault: (card: Card) => void;
  selected: boolean;
}

const CardRow = ({
  card,
  onDelete,
  onEdit,
  onSelect,
  onSetDefault,
  selected,
}: CardRowProps) => {
  return (
    <article className="flex flex-col gap-2">
      <button
        type="button"
        aria-pressed={selected}
        onClick={() => onSelect(card)}
        className={cn(
          "flex min-h-36 flex-col justify-between rounded-2xl bg-ink p-5 text-left text-on-dark transition-colors hover:bg-ink-strong",
          selected && "ring-2 ring-olive-ink ring-offset-2 ring-offset-bg",
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <CreditCardIcon className="size-6" aria-hidden="true" />
          {card.isDefault && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1 text-xs font-semibold">
              <StarIcon className="size-3" aria-hidden="true" />
              Principal
            </span>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <span className="break-words text-lg font-semibold">
            {card.name || "Cartão sem nome"}
          </span>
          <span className="text-sm text-white/70">
            Fechamento dia {card.closingDay}
          </span>
        </div>
      </button>

      <div className="flex justify-end gap-1">
        {!card.isDefault && (
          <IconButton
            name="favorite"
            onClick={() => onSetDefault(card)}
            title="Definir como padrão"
            aria-label="Definir como padrão"
          />
        )}
        <IconButton
          name="edit"
          onClick={() => onEdit(card)}
          title="Editar cartão"
          aria-label="Editar cartão"
        />
        <IconButton
          name="remove"
          onClick={onDelete}
          title="Excluir cartão"
          aria-label="Excluir cartão"
        />
      </div>
    </article>
  );
};

export default CardRow;
