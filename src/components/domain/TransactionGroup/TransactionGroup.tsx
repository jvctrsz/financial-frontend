import TransactionRow from "@/components/domain/TransactionRow/TransactionRow";
import type { TransactionDateGroup } from "@/utils/transactions";
import { cn } from "@/utils/cn";

interface TransactionGroupProps {
  group: TransactionDateGroup;
  categoryNames?: Record<string, string>;
  cardNames?: Record<string, string>;
  className?: string;
}

const TransactionGroup = ({
  group,
  categoryNames,
  cardNames,
  className,
}: TransactionGroupProps) => {
  return (
    <section className={cn("rounded-2xl bg-surface px-4", className)}>
      <h2 className="border-b border-control-border py-3 text-xs font-bold tracking-[0.12em] text-text-secondary">
        {group.label}
      </h2>
      {group.transactions.map((transaction) => (
        <TransactionRow
          key={transaction.id}
          transaction={transaction}
          categoryName={categoryNames?.[transaction.categoryId]}
          cardName={
            transaction.cardId ? cardNames?.[transaction.cardId] : undefined
          }
        />
      ))}
    </section>
  );
};

export default TransactionGroup;
