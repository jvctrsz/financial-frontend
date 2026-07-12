import { Input, Panel } from "@/components/ui";
import { formatCurrency } from "@/utils/currency";
import { formatDateWithMonthName } from "@/utils/date";
import { useBillingReport } from "./hooks/useBillingReport";

interface BillingReportTabProps {
  month: string;
  selectedDate: string;
  onSelectedDateChange: (date: string) => void;
}

const BillingReportTab = ({
  month,
  selectedDate,
  onSelectedDateChange,
}: BillingReportTabProps) => {
  const { data: report, error, isLoading } = useBillingReport(month);

  return (
    <Panel
      title={
        <h2 className="text-base font-bold text-app-text">Faturas do mês</h2>
      }
      actions={
        <Input
          name="billing-month"
          label="Mês da fatura"
          type="date"
          value={selectedDate}
          onChange={(event) => onSelectedDateChange(event.target.value)}
        />
      }
      isLoading={isLoading}
      hasError={!!error}
      wrapperClassName="max-w-none shadow-card"
      className="flex flex-col gap-4"
    >
      {report && (
        <>
          <Panel
            wrapperClassName="max-w-none border-primary bg-linear-to-br from-primary to-primary-light text-surface shadow-soft"
            className="flex items-center justify-between gap-4"
          >
            <span className="text-sm font-semibold text-surface/85">
              Total das faturas
            </span>
            <strong className="text-2xl font-extrabold">
              {formatCurrency(report.total)}
            </strong>
          </Panel>

          {report.cards.length === 0 && (
            <p className="p-4 text-center text-sm text-app-text-secondary">
              Nenhuma fatura encontrada para este mês.
            </p>
          )}

          <section className="grid gap-4 lg:grid-cols-2">
            {report.cards.map((card) => (
              <Panel
                key={card.cardId}
                wrapperClassName="max-w-none gap-0 overflow-hidden p-0 shadow-card"
                className="flex flex-col"
              >
                <header className="flex flex-col gap-1 bg-linear-to-br from-primary to-primary-light p-4 text-surface">
                  <span className="text-sm font-bold">{card.cardName}</span>
                  <strong className="text-2xl font-extrabold">
                    {formatCurrency(card.total)}
                  </strong>
                </header>
                <div className="flex flex-col px-4 py-2">
                  {card.transactions.length === 0 && (
                    <p className="py-5 text-center text-sm text-app-text-secondary">
                      Nenhuma transação nesta fatura.
                    </p>
                  )}

                  {card.transactions.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between gap-4 border-b border-app-border py-3 last:border-b-0"
                    >
                      <div className="flex min-w-0 flex-col">
                        <span className="wrap-break-word text-sm font-semibold text-app-text">
                          {transaction.description}
                        </span>
                        <span className="text-xs text-app-text-secondary">
                          {formatDateWithMonthName(transaction.transactionDate)}
                        </span>
                      </div>
                      <strong className="shrink-0 text-sm text-app-text">
                        {formatCurrency(transaction.amount)}
                      </strong>
                    </div>
                  ))}
                </div>
              </Panel>
            ))}
          </section>
        </>
      )}
    </Panel>
  );
};

export default BillingReportTab;
