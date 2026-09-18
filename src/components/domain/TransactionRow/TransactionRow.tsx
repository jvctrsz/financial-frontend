import type { Transaction } from "@/types/api";
import MoneyText from "@/components/domain/MoneyText/MoneyText";
import { formatDateAsDayMonthYear } from "@/utils/date";
import { cn } from "@/utils/cn";

interface TransactionRowProps {
  transaction: Transaction;
  categoryName?: string;
  cardName?: string;
  kind?: "income" | "expense";
  className?: string;
}

const TransactionRow = ({
  transaction,
  categoryName,
  cardName,
  kind = "expense",
  className,
}: TransactionRowProps) => {
  const tone = kind === "income" ? "income" : "expense";
  const metadata = [
    categoryName,
    cardName,
    formatDateAsDayMonthYear(transaction.transactionDate),
  ].filter(Boolean);

  return (
    <article
      className={cn(
        "flex items-center justify-between gap-4 border-b border-control-border py-4 last:border-b-0",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <p className="break-words text-sm font-semibold text-ink">
          {transaction.description || "Lançamento sem descrição"}
        </p>
        <p className="break-words text-xs text-text-secondary">
          {metadata.join(" · ")}
        </p>
      </div>
      <MoneyText
        value={transaction.amount}
        tone={tone}
        sign={kind === "income" ? "plus" : "minus"}
        className="text-sm font-semibold"
      />
    </article>
  );
};

export default TransactionRow;
