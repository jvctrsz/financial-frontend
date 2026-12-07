import type { Transaction } from "@/types/api";
import {
  getTransactionCategoryLabel,
  type TransactionDateGroup,
} from "@/utils/transactions";
import TransactionRow from "../../TransactionRow";

interface TransactionsGroupProps {
  group: TransactionDateGroup;
  onRemove: (transaction: Transaction) => void;
}

const TransactionsGroup = ({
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
          categoryName={getTransactionCategoryLabel(transaction)}
          cardName={transaction.card?.name}
          onRemove={() => onRemove(transaction)}
        />
      ))}
    </section>
  );
};

export default TransactionsGroup;
