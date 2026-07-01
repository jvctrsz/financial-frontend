import {
  CreditCardIcon,
  PencilSquareIcon,
  StarIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { cn } from "@/utils/cn";
import { type Card } from "@/types/api";

interface CardRowProps {
  card: Card;
  onEdit: (card: Card) => void;
  onSetDefault: (card: Card) => void;
  onDelete: (card: Card) => void;
}

const CardRow = ({ card, onEdit, onSetDefault, onDelete }: CardRowProps) => {
  return (
    <article className="group relative">
      <div
        className={cn(
          "flex aspect-video flex-col justify-between rounded-2xl p-5 text-white shadow-soft bg-linear-to-br",
          card.isDefault
            ? "from-primary to-primary-light"
            : "from-success to-primary",
        )}
      >
        <CreditCardIcon className="size-6 opacity-85" />
        <div>
          <h2 className="text-lg font-bold">{card.name}</h2>
          <p className="mt-0.5 text-sm opacity-85">
            Fecha todo dia {card.closingDay}
          </p>
          {card.isDefault && (
            <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/25 px-3 py-1 text-xs font-semibold text-white">
              <StarIcon className="size-3" />
              Padrão
            </span>
          )}
        </div>
      </div>

      <div className="absolute right-3 top-3 flex gap-1 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
        {!card.isDefault && (
          <button
            type="button"
            onClick={() => onSetDefault(card)}
            title="Definir como padrão"
            aria-label="Definir como padrão"
            className="flex size-9 items-center justify-center rounded-xl bg-white text-success shadow-card transition-colors hover:bg-success-soft"
          >
            <StarIcon className="size-4" />
          </button>
        )}
        <button
          type="button"
          onClick={() => onEdit(card)}
          title="Editar"
          aria-label="Editar cartao"
          className="flex size-9 items-center justify-center rounded-xl bg-white text-app-text-secondary shadow-card transition-colors hover:bg-app-bg hover:text-app-text"
        >
          <PencilSquareIcon className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(card)}
          title="Excluir"
          aria-label="Excluir cartao"
          className="flex size-9 items-center justify-center rounded-xl bg-white text-danger shadow-card transition-colors hover:bg-danger-soft"
        >
          <TrashIcon className="size-4" />
        </button>
      </div>
    </article>
  );
};

export default CardRow;
