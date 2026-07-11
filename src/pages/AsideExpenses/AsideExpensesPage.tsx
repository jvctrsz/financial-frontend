import { BanknotesIcon, PlusIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Panel } from "@/components/ui";
import { useAsideExpenses } from "@/hooks/useAsideExpenses";
import { formatCurrency } from "@/utils/currency";
import { formatDateWithMonthName } from "@/utils/date";

const AsideExpensesPage = () => {
  const { data: asideExpenses = [], error, isLoading } = useAsideExpenses();

  return (
    <Panel
      title="Gastos à parte"
      subtitle="Acompanhe valores reservados que reduzem diretamente o saldo disponível."
      actions={
        <Button type="button">
          <PlusIcon className="size-4" />
          Novo gasto
        </Button>
      }
      isLoading={isLoading}
      hasError={!!error}
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col"
    >
      {asideExpenses.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-10 text-center text-sm text-app-text-secondary">
          Nenhum gasto à parte cadastrado ainda.
        </p>
      )}

      {asideExpenses.length > 0 &&
        asideExpenses.map((asideExpense) => (
          <article
            key={asideExpense.id}
            className="flex flex-col gap-3 border-b border-app-border py-4 last:border-b-0 md:flex-row md:items-center md:justify-between"
          >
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

            <strong className="text-sm font-bold text-danger">
              - {formatCurrency(asideExpense.amount)}
            </strong>
          </article>
        ))}
    </Panel>
  );
};

export default AsideExpensesPage;
