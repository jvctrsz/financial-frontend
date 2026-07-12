import { WalletIcon } from "@heroicons/react/24/outline";
import { Badge, IconButton } from "@/components/ui";
import { formatCurrency } from "@/utils/currency";
import { formatDateWithMonthName } from "@/utils/date";
import { type Income } from "./types";

interface IncomeRowProps {
  income: Income;
  onRemove: () => void;
}

const IncomeRow = ({ income, onRemove }: IncomeRowProps) => {
  return (
    <article className="flex w-full flex-col gap-3 border-b border-app-border py-4 last:border-b-0 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-success-soft text-success">
          <WalletIcon className="size-5" />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="wrap-break-word text-sm font-semibold text-app-text">
              {income.description}
            </span>
            <Badge color={income.includeInBalance ? "green" : "gray"}>
              {income.includeInBalance
                ? "Incluído no saldo"
                : "Não incluído no saldo"}
            </Badge>
          </div>
          <span className="text-xs text-app-text-secondary">
            {formatDateWithMonthName(income.month)}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 md:justify-end">
        <strong className="text-sm font-bold text-success">
          + {formatCurrency(income.amount)}
        </strong>
        <IconButton
          name="remove"
          aria-label="Remover entrada"
          title="Remover entrada"
          onClick={onRemove}
        />
      </div>
    </article>
  );
};

export default IncomeRow;
