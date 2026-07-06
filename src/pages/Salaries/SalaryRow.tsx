import { BanknotesIcon } from "@heroicons/react/24/outline";
import { IconButton } from "@/components/ui";
import { type Salary } from "@/types/api";
import { cn } from "@/utils/cn";
import { formatCurrency } from "@/utils/currency";
import { formatDateWithMonthName } from "@/utils/date";

interface SalaryRowProps {
  salary: Salary;
  isCurrent: boolean;
  canRemove: boolean;
  onRemove: () => void;
}

const SalaryRow = ({
  salary,
  isCurrent,
  canRemove,
  onRemove,
}: SalaryRowProps) => {
  const amount = formatCurrency(salary.amount);
  const paidAt = formatDateWithMonthName(salary.paidAt);
  const removeTitle = canRemove
    ? "Remover salário"
    : "Apenas o salário mais recente pode ser removido.";

  return (
    <article
      className={cn(
        "flex w-full flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between",
        isCurrent
          ? "rounded-xl border border-primary bg-primary-soft"
          : "border-b border-app-border last:border-b-0",
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-xl bg-app-bg text-app-text-secondary",
            isCurrent && "bg-surface text-primary",
          )}
        >
          <BanknotesIcon className="size-5" />
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="wrap-break-word text-sm font-semibold text-app-text">
            {amount}
          </span>
          <span className="text-xs text-app-text-secondary">
            Recebido em {paidAt}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 md:justify-end">
        {isCurrent && (
          <span className="inline-flex w-fit shrink-0 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-primary">
            Vigente
          </span>
        )}
        <IconButton
          aria-label="Remover salário"
          name="remove"
          disabled={!canRemove}
          title={removeTitle}
          onClick={onRemove}
        />
      </div>
    </article>
  );
};

export default SalaryRow;
