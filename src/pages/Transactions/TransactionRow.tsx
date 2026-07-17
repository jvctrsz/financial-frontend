import {
  ArrowsRightLeftIcon,
  CalendarDaysIcon,
  CreditCardIcon,
} from "@heroicons/react/24/outline";
import { Badge, IconButton } from "@/components/ui";
import { type Transaction } from "@/types/api";
import { formatCurrency } from "@/utils/currency";
import { formatDateAsDayMonthYear } from "@/utils/date";
import {
  TRANSACTION_TYPE_COLORS,
  TRANSACTION_TYPE_LABEL,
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
  const transactionDate = formatDateAsDayMonthYear(transaction.transactionDate);
  const hasFixedExpense = transaction.fixedExpenseId !== null;
  const isRemovable =
    !transaction.fixedExpenseId && !transaction.installmentExpenseId;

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
            <Badge color={TRANSACTION_TYPE_COLORS[transaction.type]}>
              {TRANSACTION_TYPE_LABEL[transaction.type]}
            </Badge>
            {hasFixedExpense && (
              <Badge color="amber">Fixo</Badge>
            )}
            {hasFixedExpense && transaction.paid !== null && (
              <Badge color={transaction.paid ? "green" : "gray"}>
                {transaction.paid ? "Pago" : "Pendente"}
              </Badge>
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

      <div className="flex flex-wrap items-center justify-between gap-3 md:justify-end">
        <strong className="text-sm font-bold text-danger">
          - {formatCurrency(transaction.amount)}
        </strong>
        {isRemovable && (
          <IconButton
            aria-label="Remover transação"
            name="remove"
            title="Remover transação"
            onClick={onRemove}
          />
        )}
      </div>
    </article>
  );
};

export default TransactionRow;
