import type { SelectOption } from "@/components/ui/Select";
import type { Card } from "@/types/api";
import type { TransactionDateGroup } from "@/utils/transactions";
import { getCardLabel, getCategoryLabel } from "../../utils/functions";
import TransactionRow from "../../TransactionRow";

interface TransactionsGroupProps {
  cards: Card[];
  categoryOptions: SelectOption[];
  group: TransactionDateGroup;
  onRemove: (transactionId: string) => void;
}

const TransactionsGroup = ({
  cards,
  categoryOptions,
  group,
  onRemove,
}: TransactionsGroupProps) => {
  return (
    <section aria-labelledby={`transaction-group-${group.key}`}>
      <h2
        id={`transaction-group-${group.key}`}
        className="flex items-center gap-3 py-2 text-xs font-semibold tracking-[0.04em] text-text-secondary"
      >
        <span>{group.label}</span>
        <span className="h-px flex-1 bg-border" />
      </h2>
      {group.transactions.map((transaction) => (
        <TransactionRow
          key={transaction.id}
          transaction={transaction}
          categoryName={getCategoryLabel(
            categoryOptions,
            transaction.categoryId,
          )}
          cardName={getCardLabel(cards, transaction.cardId)}
          onRemove={() => onRemove(transaction.id)}
        />
      ))}
    </section>
  );
};

export default TransactionsGroup;
