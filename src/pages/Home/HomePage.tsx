import { useRef } from "react";
import { AutoModal, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import PageHeader from "@/components/domain/PageHeader/PageHeader";
import { useCards } from "@/hooks/useCards";
import { useCategoryOptions } from "@/hooks/useCategoryOptions";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useTransactions } from "@/hooks/useTransactions";
import { usePeriodReport } from "@/hooks/usePeriodReport";
import AddTransaction from "../Transactions/AddTransaction";
import HomePeriodSummary from "./components/HomePeriodSummary/HomePeriodSummary";
import HomeRecentTransactions from "./components/HomeRecentTransactions/HomeRecentTransactions";

const HomePage = () => {
  const addModalRef = useRef<AutoModalRef>(null);
  const { data: currentUser, mutate: mutateCurrentUser } = useCurrentUser();
  const {
    data: transactions = [],
    error: transactionsError,
    isLoading: isTransactionsLoading,
    balanceReport,
    mutate,
  } = useTransactions();
  const {
    data: periodReport,
    error: periodError,
    isLoading: isPeriodLoading,
    mutate: mutatePeriod,
  } = usePeriodReport(balanceReport?.periodId);
  const {
    data: cards = [],
    error: cardsError,
    isLoading: isCardsLoading,
    mutate: mutateCards,
  } = useCards();
  const {
    options: categoryOptions,
    error: categoriesError,
    isLoading: isCategoriesLoading,
    mutate: mutateCategories,
  } = useCategoryOptions();

  const isLoading =
    isTransactionsLoading ||
    isPeriodLoading ||
    isCardsLoading ||
    isCategoriesLoading;
  const hasError =
    !!transactionsError || !!periodError || !!cardsError || !!categoriesError;
  const handleRetry = async () => {
    await Promise.all([
      mutate(),
      mutatePeriod(),
      mutateCards(),
      mutateCategories(),
      mutateCurrentUser(),
    ]);
  };

  return (
    <Panel
      surface={false}
      isLoading={isLoading}
      hasError={hasError}
      loadingVariant="summary"
      onRetry={() => void handleRetry()}
      wrapperClassName="max-w-none p-0"
      className="flex flex-col gap-8"
    >
      <PageHeader
        title="Meu mês"
        subtitle={currentUser?.name ? `Olá, ${currentUser.name}` : undefined}
      />
      <HomePeriodSummary
        balanceReport={balanceReport}
        periodReport={periodReport}
      />
      <HomeRecentTransactions
        cards={cards}
        categoryOptions={categoryOptions}
        onCreate={() => addModalRef.current?.show()}
        transactions={transactions}
      />
      <AutoModal ref={addModalRef}>
        <AddTransaction mutate={mutate} />
      </AutoModal>
    </Panel>
  );
};

export default HomePage;
