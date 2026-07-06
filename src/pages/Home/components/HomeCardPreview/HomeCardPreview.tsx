import { CreditCardIcon, StarIcon } from "@heroicons/react/24/outline";
import { type Card } from "@/types/api";
import { cn } from "@/utils/cn";

interface HomeCardPreviewProps {
  card: Card;
}

const HomeCardPreview = ({ card }: HomeCardPreviewProps) => {
  return (
    <article
      className={cn(
        "flex min-h-32 flex-col justify-between rounded-2xl p-5 text-surface shadow-card bg-linear-to-br",
        card.isDefault
          ? "from-primary to-primary-light"
          : "from-success to-primary",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <CreditCardIcon className="size-6 shrink-0 opacity-85" />
        {card.isDefault && (
          <span className="inline-flex items-center gap-1 rounded-full bg-surface/25 px-3 py-1 text-xs font-semibold text-surface">
            <StarIcon className="size-3" />
            Padrão
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="truncate text-lg font-bold">{card.name}</h3>
        <p className="text-sm text-surface/85">
          Fecha todo dia {card.closingDay}
        </p>
      </div>
    </article>
  );
};

export default HomeCardPreview;
