import { useRef } from "react";
import {
  CalendarDaysIcon,
  CreditCardIcon,
  PlusIcon,
  RectangleStackIcon,
} from "@heroicons/react/24/outline";
import { AutoModal, Badge, Button, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { useInstallmentExpenses } from "@/hooks/useInstallmentExpenses";
import { formatCurrency } from "@/utils/currency";
import { formatLongDate } from "@/utils/date";
import AddInstallmentExpense from "./AddInstallmentExpense";

const InstallmentExpensesPage = () => {
  const addModalRef = useRef<AutoModalRef>(null);
  const {
    data: installmentExpenses = [],
    error,
    isLoading,
    mutate,
  } = useInstallmentExpenses();

  return (
    <Panel
      title="Gastos parcelados"
      subtitle="Acompanhe compras divididas em parcelas e os lançamentos futuros gerados por elas."
      actions={
        <Button type="button" onClick={() => addModalRef.current?.show()}>
          <PlusIcon className="size-4" />
          Novo gasto
        </Button>
      }
      isLoading={isLoading}
      hasError={!!error}
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col"
    >
      {installmentExpenses.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-10 text-center text-sm text-app-text-secondary">
          Nenhum gasto parcelado cadastrado ainda.
        </p>
      )}

      {installmentExpenses.length > 0 &&
        installmentExpenses.map((installmentExpense) => (
          <article
            key={installmentExpense.id}
            className="flex flex-col gap-3 border-b border-app-border py-4 last:border-b-0 md:flex-row md:items-center md:justify-between"
          >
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
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-app-text-secondary">
                  <span>{installmentExpense.category.name}</span>
                  <span className="inline-flex items-center gap-1">
                    <CalendarDaysIcon className="size-3.5" />
                    Inicio em {formatLongDate(installmentExpense.startMonth)}
                  </span>
                  {installmentExpense.card && (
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
            </div>
          </article>
        ))}
      <AutoModal ref={addModalRef}>
        <AddInstallmentExpense mutate={mutate} />
      </AutoModal>
    </Panel>
  );
};

export default InstallmentExpensesPage;
