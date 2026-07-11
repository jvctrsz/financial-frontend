import { useState } from "react";
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from "@headlessui/react";
import { BanknotesIcon } from "@heroicons/react/24/outline";
import { Panel, Select } from "@/components/ui";
import { cn } from "@/utils/cn";
import { formatCurrency } from "@/utils/currency";
import {
  BILLING_CARDS,
  BILLING_MONTH_OPTIONS,
  CATEGORY_EXPENSES,
  PERIOD_SUMMARY,
} from "./mockData";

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
      <TabGroup>
        <TabList className="flex gap-1 border-b border-app-border">
          {["Período", "Faturas"].map((label) => (
            <Tab
              key={label}
              className={({ selected }) =>
                cn(
                  "border-b-2 border-transparent px-4 py-3 text-sm font-semibold text-app-text-secondary outline-none transition-colors hover:text-app-text focus:bg-primary-soft",
                  selected && "border-primary text-primary",
                )
              }
            >
              {label}
            </Tab>
          ))}
        </TabList>

        <TabPanels className="mt-6">
          <TabPanel className="flex flex-col gap-6 outline-none">
            <section className="grid gap-4 md:grid-cols-3">
              <div className="flex flex-col gap-2 rounded-2xl bg-linear-to-br from-primary to-primary-light p-5 text-surface shadow-soft">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase text-surface/85">
                  <BanknotesIcon className="size-4" />
                  Disponível no período
                </span>
                <strong className="text-3xl font-extrabold">
                  {formatCurrency(PERIOD_SUMMARY.available)}
                </strong>
              </div>
              <div className="flex flex-col gap-2 rounded-2xl border border-app-border bg-surface p-5 shadow-card">
                <span className="text-sm font-semibold text-app-text-secondary">
                  Entradas
                </span>
                <strong className="text-2xl font-bold text-success">
                  {formatCurrency(PERIOD_SUMMARY.incomes)}
                </strong>
              </div>
              <div className="flex flex-col gap-2 rounded-2xl border border-app-border bg-surface p-5 shadow-card">
                <span className="text-sm font-semibold text-app-text-secondary">
                  Gastos
                </span>
                <strong className="text-2xl font-bold text-danger">
                  {formatCurrency(PERIOD_SUMMARY.expenses)}
                </strong>
              </div>
            </section>

            <Panel
              title={
                <h2 className="text-base font-bold text-app-text">
                  Gastos por categoria
                </h2>
              }
              wrapperClassName="max-w-none p-5 shadow-card"
              className="flex flex-col"
            >
              {CATEGORY_EXPENSES.map((categoryExpense) => (
                <div
                  key={categoryExpense.name}
                  className="flex items-center justify-between gap-4 border-b border-app-border py-3 last:border-b-0"
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold text-app-text">
                      {categoryExpense.name}
                    </span>
                    <span className="text-xs text-app-text-secondary">
                      {categoryExpense.percentage}% dos gastos
                    </span>
                  </div>
                  <strong className="text-sm text-danger">
                    {formatCurrency(categoryExpense.amount)}
                  </strong>
                </div>
              ))}
            </Panel>
          </TabPanel>

          <TabPanel className="flex flex-col gap-6 outline-none">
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
          </TabPanel>
        </TabPanels>
      </TabGroup>
    </Panel>
  );
};

export default ReportsPage;
