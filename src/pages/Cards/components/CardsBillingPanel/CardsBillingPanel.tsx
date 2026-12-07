import { CalendarDaysIcon } from "@heroicons/react/24/outline";
import { Input, Panel } from "@/components/ui";
import MoneyText from "@/components/domain/MoneyText/MoneyText";
import type { Card } from "@/types/api";
import { formatDateWithMonthName } from "@/utils/date";
import { useBillingReport } from "@/hooks/useBillingReport";

interface CardsBillingPanelProps {
  billingMonth: string;
  selectedCard?: Card;
  onBillingMonthChange: (month: string) => void;
}

const CardsBillingPanel = ({
  billingMonth,
  selectedCard,
  onBillingMonthChange,
}: CardsBillingPanelProps) => {
  const {
    data: report,
    error,
    isLoading,
    mutate,
  } = useBillingReport(billingMonth);
  const selectedBilling = report?.cards.find(
    (billingCard) => billingCard.cardId === selectedCard?.id,
  );

  return (
    <Panel
      title="Fatura do mês selecionado"
      actions={
        <Input
          name="card-billing-month"
          label="Mês da fatura"
          type="month"
          value={billingMonth}
          onChange={(event) =>
            event.target.value && onBillingMonthChange(event.target.value)
          }
        />
      }
      isLoading={isLoading}
      hasError={!!error}
      onRetry={() => void mutate()}
      loadingVariant="list"
      wrapperClassName="max-w-none lg:col-span-2"
      className="flex flex-col gap-6"
    >
      {selectedCard && (
        <div className="flex flex-col gap-2 border-b border-border pb-5">
          <span className="text-sm text-text-secondary">
            {selectedCard.name}
          </span>
          {selectedBilling ? (
            <MoneyText
              value={selectedBilling.total}
              className="whitespace-normal wrap-break-word font-display text-4xl font-semibold tracking-tight"
            />
          ) : (
            <span className="font-display text-4xl font-semibold tracking-tight text-text-secondary">
              Indisponível
            </span>
          )}
          <span className="text-sm text-text-secondary">
            Fechamento dia {selectedCard.closingDay}
          </span>
        </div>
      )}

      {!selectedCard && (
        <p className="text-sm text-text-secondary">
          Selecione um cartão para consultar a fatura.
        </p>
      )}

      {selectedCard && selectedBilling?.transactions.length === 0 && (
        <p className="text-sm text-text-secondary">
          Nenhuma transação encontrada para este cartão no mês selecionado.
        </p>
      )}

      {selectedCard &&
        selectedBilling &&
        selectedBilling.transactions.length > 0 && (
          <section aria-labelledby="card-billing-transactions">
            <h2
              id="card-billing-transactions"
              className="pb-2 text-base font-semibold text-ink"
            >
              Lançamentos da fatura
            </h2>
            {selectedBilling.transactions.map((transaction) => (
              <article
                key={transaction.id}
                className="flex items-center gap-4 border-b border-border py-4 last:border-b-0"
              >
                <CalendarDaysIcon
                  className="size-5 shrink-0 text-ink"
                  aria-hidden="true"
                />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="break-words text-sm font-semibold text-ink">
                    {transaction.description || "Lançamento sem descrição"}
                  </span>
                  <span className="text-xs text-text-secondary">
                    Compra em{" "}
                    {formatDateWithMonthName(transaction.transactionDate)}
                  </span>
                </div>
                <MoneyText
                  value={transaction.amount}
                  className="text-sm font-semibold"
                />
              </article>
            ))}
          </section>
        )}
    </Panel>
  );
};

export default CardsBillingPanel;
