import { BanknotesIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "@/components/domain/EmptyState/EmptyState";
import PeriodSelect from "@/components/domain/PeriodSelect/PeriodSelect";
import MoneyText from "@/components/domain/MoneyText/MoneyText";
import { AsyncState, Panel } from "@/components/ui";
import { formatDateWithMonthName } from "@/utils/date";
import { usePeriodReport } from "@/hooks/usePeriodReport";

const PeriodReportTab = () => {
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>();
  const {
    data: report,
    error,
    isLoading,
    hasNoPeriod,
    mutate,
  } = usePeriodReport(selectedPeriodId);

  if (hasNoPeriod) {
    return (
      <EmptyState
        title="Nenhum período aberto."
        message="Cadastre seu salário para ver o relatório do período."
        action={
          <Link to="/salarios" className="font-semibold text-primary">
            Cadastrar salário
          </Link>
        }
      />
    );
  }

  return (
    <Panel
      surface={false}
      title={<h2 className="text-lg font-semibold text-ink">Período</h2>}
      actions={
        <PeriodSelect
          value={report?.period.id}
          onChange={setSelectedPeriodId}
        />
      }
      subtitle={
        report
          ? `Iniciado em ${formatDateWithMonthName(report.period.startedAt)}`
          : undefined
      }
      wrapperClassName="max-w-none p-0"
    >
      <AsyncState
        isLoading={isLoading}
        hasError={!!error}
        onRetry={() => void mutate()}
        loadingVariant="summary"
        className="flex flex-col gap-8"
      >
        {report && (
          <>
            <section className="flex flex-col gap-6 border-b border-border pb-6">
              <div className="flex flex-col gap-2">
                <span className="flex items-center gap-2 text-sm text-text-secondary">
                  <BanknotesIcon className="size-5" aria-hidden="true" />
                  Disponível no período
                </span>
                <MoneyText
                  value={report.totals.available}
                  className="font-display text-4xl font-semibold tracking-tight sm:text-5xl"
                />
              </div>

              <dl className="grid gap-5 border-t border-border pt-5 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex flex-col gap-1">
                  <dt className="text-sm text-text-secondary">Salário</dt>
                  <dd>
                    <MoneyText
                      value={report.totals.salary}
                      tone="income"
                      sign="plus"
                      className="text-base font-semibold"
                    />
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-sm text-text-secondary">Entradas</dt>
                  <dd>
                    <MoneyText
                      value={report.totals.incomes}
                      tone="income"
                      sign="plus"
                      className="text-base font-semibold"
                    />
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-sm text-text-secondary">Transações</dt>
                  <dd>
                    <MoneyText
                      value={report.totals.transactions}
                      tone="expense"
                      sign="minus"
                      className="text-base font-semibold"
                    />
                  </dd>
                </div>
                <div className="flex flex-col gap-1">
                  <dt className="text-sm text-text-secondary">Gastos à parte</dt>
                  <dd>
                    <MoneyText
                      value={report.totals.asideExpenses}
                      tone="expense"
                      sign="minus"
                      className="text-base font-semibold"
                    />
                  </dd>
                </div>
              </dl>
            </section>

            <section
              aria-labelledby="report-categories"
              className="flex flex-col gap-4"
            >
              <h3
                id="report-categories"
                className="text-lg font-semibold text-ink"
              >
                Gastos por categoria
              </h3>
              {report.byCategory.length === 0 && (
                <p className="text-sm text-text-secondary">
                  Nenhum gasto por categoria neste período.
                </p>
              )}
              {report.byCategory.length > 0 && (
                <div className="flex flex-col">
                  {report.byCategory.map((category) => (
                    <div
                      key={category.category}
                      className="flex flex-col gap-3 border-b border-border py-4 first:pt-0 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="wrap-break-word min-w-0 text-sm font-semibold text-ink">
                          {category.category}
                        </span>
                        <MoneyText
                          value={category.total}
                          tone="expense"
                          className="shrink-0 text-sm font-semibold"
                        />
                      </div>
                      {category.children.map((subcategory) => (
                        <div
                          key={subcategory.subcategory}
                          className="flex items-center justify-between gap-4 pl-4 text-sm"
                        >
                          <span className="wrap-break-word min-w-0 text-text-secondary">
                            {subcategory.subcategory}
                          </span>
                          <MoneyText
                            value={subcategory.total}
                            tone="expense"
                            className="shrink-0 text-sm"
                          />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </AsyncState>
    </Panel>
  );
};

export default PeriodReportTab;
