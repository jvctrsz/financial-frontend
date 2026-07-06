import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  BanknotesIcon,
  CalendarDaysIcon,
  CreditCardIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { Panel } from "@/components/ui";
import { useCards } from "@/hooks/useCards";
import { useCategoryOptions } from "@/hooks/useCategoryOptions";
import { useTransactions } from "@/hooks/useTransactions";
import { cn } from "@/utils/cn";
import { formatCurrency } from "@/utils/currency";
import { formatDateWithMonthName } from "@/utils/date";
import {
  getCategoryLabel,
  getCategorySummaries,
  getDefaultCard,
  getRecentTransactions,
  getTransactionAmountTotal,
} from "./utils/functions";

const HomePage = () => {
  const {
    data: transactions = [],
    error: transactionsError,
    isLoading: isTransactionsLoading,
    balanceReport,
  } = useTransactions();
  const {
    data: cards = [],
    error: cardsError,
    isLoading: isCardsLoading,
  } = useCards();
  const {
    options: categoryOptions,
    error: categoriesError,
    isLoading: isCategoriesLoading,
  } = useCategoryOptions();

  const totalSpent = getTransactionAmountTotal(transactions);
  const defaultCard = getDefaultCard(cards);
  const recentTransactions = getRecentTransactions(transactions);
  const categorySummaries = getCategorySummaries(transactions, categoryOptions);
  const isLoading =
    isTransactionsLoading || isCardsLoading || isCategoriesLoading;
  const hasError = !!transactionsError || !!cardsError || !!categoriesError;

  const summaryCards = [
    {
      title: "Saldo disponivel",
      value: formatCurrency(balanceReport?.available ?? 0),
      helper: balanceReport?.periodId
        ? "Relatorio do período atual"
        : "Período atual não encontrado",
      icon: <ArrowDownIcon className="size-5" />,
      iconClassName: "bg-success-soft text-success",
      valueClassName: "text-success",
    },
    {
      title: "Gastos do período",
      value: formatCurrency(totalSpent),
      helper: `${transactions.length} transações registradas`,
      icon: <ArrowUpIcon className="size-5" />,
      iconClassName: "bg-danger-soft text-danger",
      valueClassName: "text-danger",
    },
    {
      title: "Cartões cadastrados",
      value: String(cards.length),
      helper: defaultCard
        ? `Padrão: ${defaultCard.name}`
        : "Nenhum cartão padrão",
      icon: <CreditCardIcon className="size-5" />,
      iconClassName: "bg-primary-soft text-primary",
      valueClassName: "text-app-text",
    },
  ];

  return (
    <Panel
      title="Inicio"
      subtitle="Visao geral do período atual com saldos, resumo e movimentações recentes."
      isLoading={isLoading}
      hasError={hasError}
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col gap-6"
    >
      <section className="relative overflow-hidden rounded-2xl border border-primary bg-gradient-to-br from-primary to-primary-light p-6 text-surface shadow-soft md:p-8">
        <div className="relative flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase text-surface/85">
            <BanknotesIcon className="size-4" />
            Disponivel neste período
          </div>
          <strong className="text-4xl font-extrabold md:text-5xl">
            {formatCurrency(balanceReport?.available ?? 0)}
          </strong>
          <p className="flex items-center gap-2 text-sm text-surface/85">
            <CalendarDaysIcon className="size-4" />
            {balanceReport?.periodStart
              ? `Período atual: ${formatDateWithMonthName(
                  balanceReport.periodStart,
                )}`
              : "Período atual não encontrado"}
          </p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {summaryCards.map((summaryCard) => (
          <article
            key={summaryCard.title}
            className="flex flex-col gap-3 rounded-2xl border border-app-border bg-surface p-5 shadow-card"
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "flex size-10 items-center justify-center rounded-xl",
                  summaryCard.iconClassName,
                )}
              >
                {summaryCard.icon}
              </span>
              <span className="text-sm font-semibold text-app-text-secondary">
                {summaryCard.title}
              </span>
            </div>
            <strong
              className={cn("text-2xl font-bold", summaryCard.valueClassName)}
            >
              {summaryCard.value}
            </strong>
            <span className="text-xs font-medium text-app-text-secondary">
              {summaryCard.helper}
            </span>
          </article>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-2">
        <section className="flex flex-col gap-4">
          <h2 className="text-base font-bold text-app-text">
            Gastos por categoria
          </h2>
          <div className="flex flex-col gap-4 rounded-2xl border border-app-border bg-surface p-5 shadow-card">
            {categorySummaries.length === 0 && (
              <p className="p-6 text-center text-sm text-app-text-secondary">
                Nenhuma transação no período atual.
              </p>
            )}

            {categorySummaries.map((categorySummary) => (
              <div
                key={categorySummary.name}
                className="flex flex-col gap-2 text-sm"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-app-text">
                    {categorySummary.name}
                  </span>
                  <strong className="text-app-text-secondary">
                    {categorySummary.percentage}%
                  </strong>
                </div>
                <p className="text-xs font-semibold text-danger">
                  {formatCurrency(categorySummary.total)}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-bold text-app-text">
              Transações recentes
            </h2>
            <Link
              to="/transacoes"
              className="inline-flex items-center gap-2 rounded-xl px-3 p-2 text-sm font-semibold text-app-text-secondary transition-colors hover:bg-app-bg hover:text-app-text"
            >
              Ver todas
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
          <div className="flex flex-col rounded-2xl border border-app-border bg-surface p-4 shadow-card">
            {recentTransactions.length === 0 && (
              <p className="p-6 text-center text-sm text-app-text-secondary">
                Nenhuma transação recente neste período.
              </p>
            )}

            {recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center gap-3 border-b border-app-border py-3 last:border-b-0"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-danger-soft text-danger">
                  <ArrowUpIcon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold text-app-text">
                    {transaction.description}
                  </h3>
                  <p className="truncate text-xs text-app-text-secondary">
                    {getCategoryLabel(categoryOptions, transaction.categoryId)}
                  </p>
                </div>
                <strong className="shrink-0 text-sm font-bold text-danger">
                  - {formatCurrency(transaction.amount)}
                </strong>
              </div>
            ))}
          </div>
        </section>
      </section>
    </Panel>
  );
};

export default HomePage;
