import {
  BanknotesIcon,
  CalendarDaysIcon,
  CreditCardIcon,
} from "@heroicons/react/24/outline";
import { Badge } from "@/components/ui";
import {
  TRANSACTION_TYPE_COLORS,
  TRANSACTION_TYPE_LABEL,
} from "@/pages/Transactions/utils/functions";
import { type Transaction } from "@/types/api";
import { formatCurrency } from "@/utils/currency";
import { formatDateWithMonthName } from "@/utils/date";
import { type FixedExpense } from "./types";

interface FixedExpenseListItemProps {
  fixedExpense: FixedExpense;
  currentTransaction?: Transaction;
}

const FixedExpenseListItem = ({
  fixedExpense,
}: FixedExpenseListItemProps) => {
  return (
    <article className="flex flex-col gap-3 border-b border-app-border py-4 last:border-b-0 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-app-bg text-primary">
          <BanknotesIcon className="size-5" />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <strong className="wrap-break-word text-sm font-semibold text-app-text">
              {fixedExpense.name}
            </strong>
            <Badge color={TRANSACTION_TYPE_COLORS[fixedExpense.paymentMethod]}>
              {TRANSACTION_TYPE_LABEL[fixedExpense.paymentMethod]}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-app-text-secondary">
            <span>{fixedExpense.category.name}</span>
            {fixedExpense.card && (
              <span className="inline-flex items-center gap-1">
                <CreditCardIcon className="size-3.5" />
                {fixedExpense.card.name}
              </span>
            )}
            {fixedExpense.endMonth && (
              <span className="inline-flex items-center gap-1">
                <CalendarDaysIcon className="size-3.5" />
                Até {formatDateWithMonthName(fixedExpense.endMonth)}
              </span>
            )}
            {!fixedExpense.endMonth && <span>Recorrência indefinida</span>}
          </div>
        </div>
      </div>

      <strong className="text-sm font-bold text-danger">
        - {formatCurrency(fixedExpense.amount)}
      </strong>
    </article>
  );
};

export default FixedExpenseListItem;