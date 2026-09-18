import MoneyText from "@/components/domain/MoneyText/MoneyText";
import { cn } from "@/utils/cn";

interface PeriodSummaryProps {
  available: number | string;
  incomes: number | string;
  expenses: number | string;
  className?: string;
}

const PeriodSummary = ({
  available,
  incomes,
  expenses,
  className,
}: PeriodSummaryProps) => {
  return (
    <section
      className={cn(
        "grid gap-4 rounded-2xl bg-surface p-5 shadow-card sm:grid-cols-3",
        className,
      )}
    >
      <div className="flex flex-col gap-1 sm:col-span-3">
        <p className="text-sm font-medium text-text-secondary">
          Saldo disponível
        </p>
        <MoneyText value={available} className="text-3xl font-semibold" />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-text-secondary">Entradas</p>
        <MoneyText
          value={incomes}
          tone="income"
          sign="plus"
          className="text-lg font-semibold"
        />
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-text-secondary">Despesas</p>
        <MoneyText
          value={expenses}
          tone="expense"
          sign="minus"
          className="text-lg font-semibold"
        />
      </div>
    </section>
  );
};

export default PeriodSummary;
