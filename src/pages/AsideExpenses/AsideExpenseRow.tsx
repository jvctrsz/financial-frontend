import { BanknotesIcon } from "@heroicons/react/24/outline";
import { Badge, IconButton } from "@/components/ui";
import { formatCurrency } from "@/utils/currency";
import { formatDateWithMonthName } from "@/utils/date";
import { type AsideExpense } from "./types";

interface AsideExpenseRowProps {
  asideExpense: AsideExpense;
  onFinish: () => void;
  onRemove: () => void;
}

const AsideExpenseRow = ({
  asideExpense,
  onFinish,
  onRemove,
}: AsideExpenseRowProps) => {
  return (
    <article className="flex flex-col gap-3 border-b border-app-border py-4 last:border-b-0 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-app-bg text-primary">
          <BanknotesIcon className="size-5" />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <strong className="wrap-break-word text-sm font-semibold text-app-text">
              {asideExpense.description}
            </strong>
            {asideExpense.recurrent && (
              <Badge color="violet">Recorrente</Badge>
            )}
          </div>
          <span className="text-xs text-app-text-secondary">
            A partir de {formatDateWithMonthName(asideExpense.startMonth)}
            {asideExpense.endMonth &&
              ` até ${formatDateWithMonthName(asideExpense.endMonth)}`}
            {asideExpense.recurrent &&
              !asideExpense.endMonth &&
              ", sem data de encerramento"}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 md:justify-end">
        <strong className="text-sm font-bold text-danger">
          - {formatCurrency(asideExpense.amount)}
        </strong>
        <div className="flex items-center gap-2">
          {asideExpense.recurrent && (
            <IconButton
              name="finish"
              aria-label="Finalizar recorrência"
              title="Finalizar recorrência"
              onClick={onFinish}
            />
          )}
          <IconButton
            name="remove"
            aria-label="Remover gasto à parte"
            title="Remover gasto à parte"
            onClick={onRemove}
          />
        </div>
      </div>
    </article>
  );
};

export default AsideExpenseRow;
