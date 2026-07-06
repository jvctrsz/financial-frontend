import {
  ArrowRightIcon,
  BanknotesIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { Panel } from "@/components/ui";
import { useCards } from "@/hooks/useCards";
import { useCategoryOptions } from "@/hooks/useCategoryOptions";
import { useTransactions } from "@/hooks/useTransactions";
import { formatCurrency } from "@/utils/currency";
import { formatDateWithMonthName } from "@/utils/date";
import HomeCardPreview from "./components/HomeCardPreview/HomeCardPreview";
import HomeSummaryCard from "./components/HomeSummaryCard/HomeSummaryCard";
import HomeTransactionRow from "./components/HomeTransactionRow/HomeTransactionRow";
import {
  getCardLabel,
  getCategoryLabel,
  getCategorySummaries,
  getDefaultCard,
  getRecentTransactions,
  getTransactionAmountTotal,
} from "./utils/functions";
import { getHomeSummaryCards } from "./utils/summaryCards";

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

  const summaryCards = getHomeSummaryCards({
    balanceReport,
    totalSpent,
    transactionsCount: transactions.length,
    cardsCount: cards.length,
    defaultCard,
  });

  return (
    <Panel
      title="Início"
      subtitle="Visão geral do período atual com saldos, resumo e movimentações recentes."
      isLoading={isLoading}
      hasError={hasError}
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col gap-6"
    >
      <section className="relative overflow-hidden rounded-lg border border-primary bg-linear-to-br from-primary to-primary-light p-6 text-surface shadow-soft md:p-8">
        <div className="relative flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase text-surface/85">
            <BanknotesIcon className="size-4" />
            Disponível neste período
          </div>
          <strong className="wrap-break-word text-4xl font-extrabold md:text-5xl">
            {formatCurrency(balanceReport?.available ?? 0)}
          </strong>
          <p className="flex items-start gap-2 text-sm text-surface/85">
            <CalendarDaysIcon className="size-4 shrink-0" />
            {balanceReport?.periodStart
              ? `Período atual: ${formatDateWithMonthName(
                  balanceReport.periodStart,
                )}`
              : "Período atual não encontrado"}
          </p>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((summaryCard) => (
          <HomeSummaryCard key={summaryCard.title} summaryCard={summaryCard} />
        ))}
      </section>

      <Panel
        title={<h2 className="text-base font-bold text-app-text">Cartões</h2>}
        actions={
          <Link
            to="/cartoes"
            className="inline-flex items-center gap-2 rounded-lg px-3 p-2 text-sm font-semibold text-app-text-secondary transition-colors hover:bg-app-bg hover:text-app-text"
          >
            Ver cartões
            <ArrowRightIcon className="size-4" />
          </Link>
        }
        wrapperClassName="max-w-none p-5 shadow-card"
        className="flex flex-col gap-4"
      >
        {cards.length === 0 && (
          <p className="p-6 text-center text-sm text-app-text-secondary">
            Nenhum cartão cadastrado ainda.
          </p>
        )}

        {cards.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {cards.map((card) => (
              <HomeCardPreview key={card.id} card={card} />
            ))}
          </div>
        )}
      </Panel>

      <section className="grid gap-6 xl:grid-cols-2">
        <Panel
          title={
            <h2 className="text-base font-bold text-app-text">
              Gastos por categoria
            </h2>
          }
          wrapperClassName="max-w-none p-5 shadow-card"
          className="flex flex-col gap-4"
        >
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
        </Panel>

        <Panel
          title={
            <h2 className="text-base font-bold text-app-text">
              Transações recentes
            </h2>
          }
          actions={
            <Link
              to="/transacoes"
              className="inline-flex items-center gap-2 rounded-lg px-2 py-0.5 text-xs font-semibold text-app-text-secondary transition-colors hover:bg-app-bg hover:text-app-text"
            >
              Ver todas
              <ArrowRightIcon className="size-3.5" />
            </Link>
          }
          wrapperClassName="max-w-none p-5 shadow-card"
          className="flex flex-col"
        >
          {recentTransactions.length === 0 && (
            <p className="p-6 text-center text-sm text-app-text-secondary">
              Nenhuma transação recente neste período.
            </p>
          )}

          {recentTransactions.map((transaction) => (
            <HomeTransactionRow
              key={transaction.id}
              transaction={transaction}
              categoryName={getCategoryLabel(
                categoryOptions,
                transaction.categoryId,
              )}
              cardName={getCardLabel(cards, transaction.cardId)}
            />
          ))}
        </Panel>
      </section>
    </Panel>
  );
};

export default HomePage;
