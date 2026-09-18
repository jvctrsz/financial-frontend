import type { Card } from "@/types/api";
import { cn } from "@/utils/cn";

interface CardSummaryProps {
  card: Card;
  className?: string;
}

const CardSummary = ({ card, className }: CardSummaryProps) => {
  return (
    <article
      className={cn("rounded-2xl bg-ink p-5 text-white shadow-card", className)}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <p className="break-words text-lg font-semibold">
            {card.name || "Cartão sem nome"}
          </p>
          <p className="text-sm text-white/70">
            Fechamento dia {card.closingDay}
          </p>
        </div>
        {card.isDefault && (
          <span className="shrink-0 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            Principal
          </span>
        )}
      </div>
    </article>
  );
};

export default CardSummary;
