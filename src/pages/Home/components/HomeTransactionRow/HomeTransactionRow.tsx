import {
  ArrowsRightLeftIcon,
  CalendarDaysIcon,
  CreditCardIcon,
} from "@heroicons/react/24/outline";
import { type Transaction } from "@/types/api";
import { formatCurrency } from "@/utils/currency";
import { formatDateAsDayMonthYear } from "@/utils/date";

interface HomeTransactionRowProps {
  transaction: Transaction;
  categoryName: string;
  cardName?: string;
}

const HomeTransactionRow = ({
  transaction,
  categoryName,
  cardName,
}: HomeTransactionRowProps) => {
  const transactionDate = formatDateAsDayMonthYear(transaction.transactionDate);

  return (
    <article className="flex flex-col gap-3 border-b border-app-border pb-3 last:border-b-0 sm:flex-row sm:items-start">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary">
        <ArrowsRightLeftIcon className="size-5" />
      </span>

      <div className="min-w-0 flex-1">
        <h3 className="wrap-break-word text-sm font-semibold text-app-text">
          {transaction.description}
        </h3>
        <div className="flex flex-wrap items-center gap-2 text-xs text-app-text-secondary">
          <span className="wrap-break-word">{categoryName}</span>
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

      <strong className="shrink-0 text-sm font-bold text-danger sm:text-right">
        - {formatCurrency(transaction.amount)}
      </strong>
    </article>
  );
};

export default HomeTransactionRow;
