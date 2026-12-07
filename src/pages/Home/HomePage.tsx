import { useRef } from "react";
import { AsyncState, AutoModal, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import PageHeader from "@/components/domain/PageHeader/PageHeader";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import { useTransactions } from "@/hooks/useTransactions";
import { usePeriodReport } from "@/hooks/usePeriodReport";
import AddTransaction from "../Transactions/AddTransaction";
import HomeOnboarding from "./components/HomeOnboarding/HomeOnboarding";
import HomePeriodSummary from "./components/HomePeriodSummary/HomePeriodSummary";
import HomeRecentTransactions from "./components/HomeRecentTransactions/HomeRecentTransactions";

const HomePage = () => {
  const addModalRef = useRef<AutoModalRef>(null);
  const { data: currentUser } = useCurrentUser();
  const {
    data: transactions = [],
    error: transactionsError,
    isLoading: isTransactionsLoading,
    balanceReport,
    hasNoPeriod,
    mutate,
  } = useTransactions();
  const {
    data: periodReport,
    error: periodError,
    isLoading: isPeriodLoading,
    mutate: mutatePeriod,
  } = usePeriodReport();

  return (
    <Panel
      surface={false}
      wrapperClassName="max-w-none p-0"
      className="flex flex-col gap-8"
    >
      <PageHeader
        title="Meu mês"
        subtitle={currentUser?.name ? `Olá, ${currentUser.name}` : undefined}
      />
      {hasNoPeriod ? (
        <HomeOnboarding />
      ) : (
        <>
          <AsyncState
            isLoading={isPeriodLoading}
            hasError={!!periodError}
            onRetry={() => void mutatePeriod()}
            loadingVariant="summary"
          >
            <HomePeriodSummary
              balanceReport={balanceReport}
              periodReport={periodReport}
            />
          </AsyncState>
          <AsyncState
            isLoading={isTransactionsLoading}
            hasError={!!transactionsError}
            onRetry={() => void mutate()}
            loadingVariant="list"
          >
            <HomeRecentTransactions
              onCreate={() => addModalRef.current?.show()}
              transactions={transactions}
            />
          </AsyncState>
        </>
      )}
      <AutoModal ref={addModalRef}>
        <AddTransaction />
      </AutoModal>
    </Panel>
  );
};

export default HomePage;
