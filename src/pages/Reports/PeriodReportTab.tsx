import { BanknotesIcon } from "@heroicons/react/24/outline";
import { Panel } from "@/components/ui";
import { formatCurrency } from "@/utils/currency";
import { formatDateWithMonthName } from "@/utils/date";
import { usePeriodReport } from "./hooks/usePeriodReport";

const PeriodReportTab = () => {
  const { data: report, error, isLoading } = usePeriodReport();

  return (
    <Panel
      title={
        <h2 className="text-base font-bold text-app-text">Período atual</h2>
      }
      subtitle={
        report
          ? `Iniciado em ${formatDateWithMonthName(report.period.startedAt)}`
          : undefined
      }
      isLoading={isLoading}
      hasError={!!error}
      wrapperClassName="max-w-none shadow-card"
      className="flex flex-col gap-4"
    >
      {report && (
        <>
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            <Panel
              wrapperClassName="max-w-none border-primary bg-linear-to-br from-primary to-primary-light text-surface shadow-soft md:col-span-2 xl:col-span-1"
              className="flex flex-col gap-2"
            >
              <span className="flex items-center gap-2 text-xs font-semibold uppercase text-surface/85">
                <BanknotesIcon className="size-4" />
                Disponível
              </span>
              <strong className="text-2xl font-extrabold">
                {formatCurrency(report.totals.available)}
              </strong>
            </Panel>
            <Panel
              wrapperClassName="max-w-none shadow-card"
              className="flex flex-col gap-2"
            >
              <span className="text-sm font-semibold text-app-text-secondary">
                Salário
              </span>
              <strong className="text-xl font-bold text-success">
                {formatCurrency(report.totals.salary)}
              </strong>
            </Panel>
            <Panel
              wrapperClassName="max-w-none shadow-card"
              className="flex flex-col gap-2"
            >
              <span className="text-sm font-semibold text-app-text-secondary">
                Entradas
              </span>
              <strong className="text-xl font-bold text-success">
                {formatCurrency(report.totals.incomes)}
              </strong>
            </Panel>
            <Panel
              wrapperClassName="max-w-none shadow-card"
              className="flex flex-col gap-2"
            >
              <span className="text-sm font-semibold text-app-text-secondary">
                Transações
              </span>
              <strong className="text-xl font-bold text-danger">
                {formatCurrency(report.totals.transactions)}
              </strong>
            </Panel>
            <Panel
              wrapperClassName="max-w-none shadow-card"
              className="flex flex-col gap-2"
            >
              <span className="text-sm font-semibold text-app-text-secondary">
                Gastos à parte
              </span>
              <strong className="text-xl font-bold text-danger">
                {formatCurrency(report.totals.asideExpenses)}
              </strong>
            </Panel>
          </section>

          <Panel
            title={
              <h3 className="text-base font-bold text-app-text">
                Gastos por categoria
              </h3>
            }
            wrapperClassName="max-w-none shadow-card"
            className="flex flex-col"
          >
            {report.byCategory.length === 0 && (
              <p className="p-4 text-center text-sm text-app-text-secondary">
                Nenhum gasto por categoria neste período.
              </p>
            )}

            {report.byCategory.map((category) => (
              <div
                key={category.category}
                className="flex flex-col gap-3 border-b border-app-border py-4 last:border-b-0"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="wrap-break-word min-w-0 text-sm font-bold text-app-text">
                    {category.category}
                  </span>
                  <strong className="shrink-0 text-sm text-danger">
                    {formatCurrency(category.total)}
                  </strong>
                </div>
                {category.children.map((subcategory) => (
                  <div
                    key={subcategory.subcategory}
                    className="flex items-center justify-between gap-4 pl-4 text-sm"
                  >
                    <span className="wrap-break-word min-w-0 text-app-text-secondary">
                      {subcategory.subcategory}
                    </span>
                    <span className="shrink-0 font-semibold text-app-text-secondary">
                      {formatCurrency(subcategory.total)}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </Panel>
        </>
      )}
    </Panel>
  );
};

export default PeriodReportTab;
