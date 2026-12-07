import { sumMoney } from "@/utils/currency";
import MoneyText from "@/components/domain/MoneyText/MoneyText";
import PeriodLabel from "@/components/domain/PeriodLabel/PeriodLabel";
import type { PeriodReport } from "@/pages/Reports/types";
import type { BalanceReport } from "@/types/api";

interface HomePeriodSummaryProps {
  balanceReport?: BalanceReport;
  periodReport?: PeriodReport;
}

const HomePeriodSummary = ({
  balanceReport,
  periodReport,
}: HomePeriodSummaryProps) => {
  const totals = periodReport?.totals;
  const incomes = sumMoney([totals?.salary ?? 0, totals?.incomes ?? 0]);
  const expenses = sumMoney([
    totals?.transactions ?? 0,
    totals?.asideExpenses ?? 0,
  ]);

  return (
    <section className="flex flex-col gap-6" aria-labelledby="period-title">
      <div>
        <h2 id="period-title" className="text-base font-semibold text-ink">
          Período atual
        </h2>
        {balanceReport?.periodStart && (
          <PeriodLabel
            start={balanceReport.periodStart}
            end={balanceReport.periodEnd}
          />
        )}
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-sm text-text-secondary">Disponível no período</p>
        {balanceReport?.available == null ? (
          <span className="font-display text-4xl font-semibold tracking-tight text-text-secondary sm:text-5xl">
            Indisponível
          </span>
        ) : (
          <MoneyText
            value={balanceReport.available}
            aria-label={
              balanceReport.available < 0 ? "Saldo negativo" : undefined
            }
            className="block whitespace-normal wrap-break-word font-display text-4xl font-semibold tracking-tight sm:text-5xl"
          />
        )}
      </div>
      <div className="grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <span className="text-sm text-text-secondary">Entradas</span>
          {totals ? (
            <MoneyText
              value={incomes}
              tone="income"
              sign="plus"
              className="text-base font-semibold"
            />
          ) : (
            <span className="text-base font-semibold text-text-secondary">
              Indisponível
            </span>
          )}
        </div>
        <div className="flex flex-col gap-1 sm:border-l sm:border-border sm:pl-5">
          <span className="text-sm text-text-secondary">Saídas</span>
          {totals ? (
            <MoneyText
              value={expenses}
              tone="expense"
              sign="minus"
              className="text-base font-semibold"
            />
          ) : (
            <span className="text-base font-semibold text-text-secondary">
              Indisponível
            </span>
          )}
        </div>
      </div>
    </section>
  );
};

export default HomePeriodSummary;
