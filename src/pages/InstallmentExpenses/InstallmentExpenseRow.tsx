import {
  CalendarDaysIcon,
  CreditCardIcon,
  RectangleStackIcon,
} from "@heroicons/react/24/outline";
import { Badge, IconButton } from "@/components/ui";
import { type InstallmentExpense } from "@/types/api";
import { formatCurrency } from "@/utils/currency";
import { formatDateWithMonthName } from "@/utils/date";

interface InstallmentExpenseRowProps {
  installmentExpense: InstallmentExpense;
  onRemove: () => void;
}

const InstallmentExpenseRow = ({
  installmentExpense,
  onRemove,
}: InstallmentExpenseRowProps) => {
  const purchaseDate = formatDateWithMonthName(
    installmentExpense.purchaseDate,
  );
  const isBoleto = installmentExpense.paymentMethod === "BOLETO";

  return (
    <article className="flex flex-col gap-3 border-b border-app-border py-4 last:border-b-0 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-app-bg text-primary">
          <RectangleStackIcon className="size-5" />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <strong className="wrap-break-word text-sm font-semibold text-app-text">
              {installmentExpense.description}
            </strong>
            <Badge color="violet">
              {installmentExpense.totalInstallments} parcelas
            </Badge>
            {isBoleto && <Badge color="gray">Boleto</Badge>}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs text-app-text-secondary">
            <span>{installmentExpense.category.name}</span>
            <span className="inline-flex items-center gap-1">
              <CalendarDaysIcon className="size-3.5" />
              Compra em {purchaseDate}
            </span>
            {!isBoleto && installmentExpense.card && (
              <span className="inline-flex items-center gap-1">
                <CreditCardIcon className="size-3.5" />
                {installmentExpense.card.name}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 md:justify-end">
        <div className="flex flex-col md:text-right">
          <strong className="text-sm font-bold text-danger">
            - {formatCurrency(installmentExpense.installmentAmount)}
          </strong>
          <span className="text-xs text-app-text-secondary">
            Total: {formatCurrency(installmentExpense.totalAmount)}
          </span>
        </div>
        <IconButton
          aria-label="Remover gasto parcelado"
          name="remove"
          title="Remover gasto parcelado"
          onClick={onRemove}
        />
      </div>
    </article>
  );
};

export default InstallmentExpenseRow;
