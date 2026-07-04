import {
  ArrowsRightLeftIcon,
  CalendarDaysIcon,
  CreditCardIcon,
} from "@heroicons/react/24/outline";
import { IconButton } from "@/components/ui";
import { type Transaction } from "@/types/api";
import { cn } from "@/utils/cn";
import { formatCurrency } from "@/utils/currency";
import { formatShortDate } from "@/utils/date";
import {
  TRANSACTION_TYPE_LABEL,
  TRANSACTION_TYPE_STYLES,
} from "./utils/functions";

interface TransactionRowProps {
  transaction: Transaction;
  categoryName: string;
  cardName?: string;
  onRemove: () => void;
}

const TransactionRow = ({
  transaction,
  categoryName,
  cardName,
  onRemove,
}: TransactionRowProps) => {
  const transactionDate = formatShortDate(transaction.transactionDate);
  const hasFixedExpense = transaction.fixedExpenseId !== null;

  return (
    <article className="flex flex-col gap-3 border-b border-app-border py-4 last:border-b-0 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-app-bg text-primary">
          <ArrowsRightLeftIcon className="size-5" />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <strong className="wrap-break-word text-sm font-semibold text-app-text">
              {transaction.description}
            </strong>
            <span
              className={cn(
                "inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold",
                TRANSACTION_TYPE_STYLES[transaction.type],
              )}
            >
              {TRANSACTION_TYPE_LABEL[transaction.type]}
            </span>
            {hasFixedExpense && (
              <span className="inline-flex w-fit rounded-full bg-warning-soft px-3 py-1 text-xs font-semibold text-warning">
                Fixo
              </span>
            )}
            {hasFixedExpense && transaction.paid !== null && (
              <span
                className={cn(
                  "inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold",
                  transaction.paid
                    ? "bg-success-soft text-success"
                    : "bg-app-bg text-app-text-secondary",
                )}
              >
                {transaction.paid ? "Pago" : "Pendente"}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-app-text-secondary">
            <span>{categoryName}</span>
            <span className="inline-flex items-center gap-1">
              <CalendarDaysIcon className="size-3.5" />
              {transactionDate}
            </span>
            {cardName && (
              <span className="inline-flex items-center gap-1">
                <CreditCardIcon className="size-3.5" />
                {cardName}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 md:justify-end">
        <strong className="text-sm font-bold text-danger">
          - {formatCurrency(transaction.amount)}
        </strong>
        <IconButton
          aria-label="Remover transação"
          name="remove"
          title="Remover transação"
          onClick={onRemove}
        />
      </div>
    </article>
  );
};

export default TransactionRow;
