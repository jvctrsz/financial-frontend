import MoneyText from "@/components/domain/MoneyText/MoneyText";
import { AsyncState, Input, Panel } from "@/components/ui";
import { formatDateWithMonthName } from "@/utils/date";
import { useBillingReport } from "@/hooks/useBillingReport";

interface BillingReportTabProps {
  month: string;
  onMonthChange: (month: string) => void;
}

const BillingReportTab = ({
  month,
  onMonthChange,
}: BillingReportTabProps) => {
  const { data: report, error, isLoading, mutate } = useBillingReport(month);

  return (
    <Panel
      surface={false}
      title={<h2 className="text-lg font-semibold text-ink">Faturas do mês</h2>}
      actions={
        <Input
          name="billing-month"
          label="Mês da fatura"
          type="month"
          value={month}
          onChange={(event) =>
            event.target.value && onMonthChange(event.target.value)
          }
        />
      }
      wrapperClassName="max-w-none p-0"
    >
      <AsyncState
        isLoading={isLoading}
        hasError={!!error}
        onRetry={() => void mutate()}
        loadingVariant="list"
        className="flex flex-col gap-8"
      >
        {report && (
          <>
            <section className="flex items-center justify-between gap-4 border-b border-border pb-6">
              <span className="text-sm text-text-secondary">
                Total das faturas
              </span>
              <MoneyText
                value={report.total}
                className="font-display text-3xl font-semibold tracking-tight sm:text-4xl"
              />
            </section>

            {report.cards.length === 0 && (
              <p className="text-sm text-text-secondary">
                Nenhuma fatura encontrada para este mês.
              </p>
            )}

            {report.cards.length > 0 && (
              <section className="flex flex-col" aria-label="Faturas por cartão">
                {report.cards.map((card) => (
                  <article
                    key={card.cardId}
                    className="flex flex-col gap-4 border-b border-border py-5 first:pt-0 last:border-b-0 last:pb-0"
                  >
                    <header className="flex items-center justify-between gap-4">
                      <h3 className="min-w-0 break-words text-base font-semibold text-ink">
                        {card.cardName}
                      </h3>
                      <MoneyText
                        value={card.total}
                        className="shrink-0 text-base font-semibold"
                      />
                    </header>

                    {card.transactions.length === 0 && (
                      <p className="text-sm text-text-secondary">
                        Nenhuma transação nesta fatura.
                      </p>
                    )}

                    {card.transactions.length > 0 && (
                      <div className="flex flex-col pl-4">
                        {card.transactions.map((transaction) => (
                          <div
                            key={transaction.id}
                            className="flex items-center justify-between gap-4 border-t border-border py-3 first:border-t-0"
                          >
                            <div className="flex min-w-0 flex-col gap-1">
                              <span className="wrap-break-word text-sm font-medium text-ink">
                                {transaction.description}
                              </span>
                              <span className="text-xs text-text-secondary">
                                {formatDateWithMonthName(
                                  transaction.transactionDate,
                                )}
                              </span>
                            </div>
                            <MoneyText
                              value={transaction.amount}
                              className="shrink-0 text-sm font-semibold"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </section>
            )}
          </>
        )}
      </AsyncState>
    </Panel>
  );
};

export default BillingReportTab;
