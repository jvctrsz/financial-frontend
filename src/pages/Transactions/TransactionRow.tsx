import {
  ArrowsRightLeftIcon,
  CalendarDaysIcon,
  CreditCardIcon,
} from "@heroicons/react/24/outline";
import { Badge, IconButton } from "@/components/ui";
import MoneyText from "@/components/domain/MoneyText/MoneyText";
import { type Transaction } from "@/types/api";
import { formatDateAsDayMonthYear } from "@/utils/date";
import { TRANSACTION_TYPE_LABEL } from "./utils/functions";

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
  // Parcela sai pelo gasto parcelado; ocorrência de gasto fixo pode ser excluída sozinha.
  const isRemovable = !transaction.installmentExpenseId;

  return (
    <article className="flex flex-wrap items-center gap-3 border-b border-border py-4 last:border-b-0">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex size-8 shrink-0 items-center justify-center text-ink">
          <ArrowsRightLeftIcon className="size-5" />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <strong className="wrap-break-word text-sm font-semibold text-app-text">
              {transaction.description}
            </strong>
            <Badge color="gray">
              {TRANSACTION_TYPE_LABEL[transaction.type]}
            </Badge>
            {hasFixedExpense && <Badge color="amber">Fixo</Badge>}
            {hasFixedExpense && transaction.paid !== null && (
              <Badge color={transaction.paid ? "green" : "gray"}>
                {transaction.paid ? "Pago" : "Pendente"}
              </Badge>
            )}
            {transaction.installmentNumber !== null && (
              <span className="text-xs text-text-secondary">
                Parcela {transaction.installmentNumber}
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

      <div className="flex items-center gap-2">
        <MoneyText
          value={transaction.amount}
          tone="expense"
          sign="minus"
          className="text-sm font-semibold"
        />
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
