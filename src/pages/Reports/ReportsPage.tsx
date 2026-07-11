import { useState } from "react";
import { Panel, Select, Tabs } from "@/components/ui";
import { formatCurrency } from "@/utils/currency";
import PeriodReportTab from "./PeriodReportTab";
import { BILLING_CARDS, BILLING_MONTH_OPTIONS } from "./mockData";

const ReportsPage = () => {
  const [billingMonth, setBillingMonth] = useState(
    BILLING_MONTH_OPTIONS[0].value,
  );

  return (
    <Panel
      title="Relatórios"
      subtitle="Acompanhe o resultado do período atual e consulte suas faturas mensais."
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col gap-6"
    >
      <Tabs
        items={[
          {
            label: "Período",
            content: <PeriodReportTab />,
          },
          {
            label: "Faturas",
            content: (
              <div className="flex flex-col gap-6">
                <Select
                  name="billing-month"
                  label="Mês da fatura"
                  value={billingMonth}
                  onChange={setBillingMonth}
                  options={BILLING_MONTH_OPTIONS}
                  className="w-full max-w-xs"
                />

                <section className="grid gap-5 lg:grid-cols-2">
                  {BILLING_CARDS.map((card) => (
                    <article
                      key={card.id}
                      className="overflow-hidden rounded-2xl border border-app-border bg-surface shadow-card"
                    >
                      <header className="flex flex-col gap-1 bg-linear-to-br from-primary to-primary-light p-5 text-surface">
                        <span className="text-sm font-bold">{card.name}</span>
                        <strong className="text-2xl font-extrabold">
                          {formatCurrency(card.total)}
                        </strong>
                      </header>
                      <div className="flex flex-col px-5 py-2">
                        {card.transactions.map((transaction) => (
                          <div
                            key={transaction.id}
                            className="flex items-center justify-between gap-4 border-b border-app-border py-3 last:border-b-0"
                          >
                            <div className="flex flex-col">
                              <span className="text-sm font-semibold text-app-text">
                                {transaction.description}
                              </span>
                              <span className="text-xs text-app-text-secondary">
                                {transaction.date}
                              </span>
                            </div>
                            <strong className="shrink-0 text-sm text-app-text">
                              {formatCurrency(transaction.amount)}
                            </strong>
                          </div>
                        ))}
                      </div>
                    </article>
                  ))}
                </section>
              </div>
            ),
          },
        ]}
      />
    </Panel>
  );
};

export default ReportsPage;
