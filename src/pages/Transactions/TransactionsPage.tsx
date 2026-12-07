import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { useRef } from "react";
import toast from "react-hot-toast";
import { deleteTransaction } from "@/api/transactions";
import EmptyState from "@/components/domain/EmptyState/EmptyState";
import PageHeader from "@/components/domain/PageHeader/PageHeader";
import PeriodLabel from "@/components/domain/PeriodLabel/PeriodLabel";
import { AutoModal, Button, ConfirmModal, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { type ConfirmModalRef } from "@/components/ui/ConfirmModal/types";
import { useCards } from "@/hooks/useCards";
import { useCategoryOptions } from "@/hooks/useCategoryOptions";
import { useTransactions } from "@/hooks/useTransactions";
import treatGenericError from "@/utils/treatGenericError";
import { groupTransactionsByDate } from "@/utils/transactions";
import AddTransaction from "./AddTransaction";
import TransactionsGroup from "./components/TransactionsGroup/TransactionsGroup";
import TransactionsSummary from "./components/TransactionsSummary/TransactionsSummary";

const TransactionsPage = () => {
  const revalidateFinance = useRevalidateFinance();
  const addModalRef = useRef<AutoModalRef>(null);
  const confirmRef = useRef<ConfirmModalRef<string>>(null);
  const { data: cards = [] } = useCards();
  const { options: categoryOptions } = useCategoryOptions();
  const {
    data: transactions = [],
    error,
    isLoading,
    balanceReport,
    mutate,
  } = useTransactions();

  const handleConfirmRemove = async (transactionId: string) => {
    const transaction = transactions.find(
      (currentTransaction) => currentTransaction.id === transactionId,
    );

    if (!transaction) return;

    try {
      await deleteTransaction(transaction.id);
      toast.success("Transação excluída com sucesso.");
      await revalidateFinance();
    } catch (requestError) {
      treatGenericError(requestError);
    }
  };

  const transactionGroups = groupTransactionsByDate(transactions);

  return (
    <Panel
      surface={false}
      isLoading={isLoading}
      hasError={!!error}
      onRetry={() => void mutate()}
      loadingVariant="list"
      wrapperClassName="max-w-none p-0"
      className="flex flex-col gap-8"
    >
      <PageHeader
        title="Lançamentos"
        subtitle={
          balanceReport?.periodStart ? (
            <PeriodLabel
              start={balanceReport.periodStart}
              end={balanceReport.periodEnd}
            />
          ) : undefined
        }
        actions={
          <Button type="button" onClick={() => addModalRef.current?.show()}>
            Novo lançamento
          </Button>
        }
      />

      {transactions.length === 0 && (
        <EmptyState
          title="Nenhum lançamento neste período."
          message="Adicione um lançamento para acompanhar suas movimentações."
        />
      )}

      {transactions.length > 0 && (
        <>
          <TransactionsSummary transactions={transactions} />
          <div className="flex flex-col gap-4">
            {transactionGroups.map((transactionGroup) => (
              <TransactionsGroup
                key={transactionGroup.key}
                cards={cards}
                categoryOptions={categoryOptions}
                group={transactionGroup}
                onRemove={(transactionId) =>
                  confirmRef.current?.show(transactionId)
                }
              />
            ))}
          </div>
        </>
      )}

      <AutoModal ref={addModalRef}>
        <AddTransaction />
      </AutoModal>
      <ConfirmModal
        ref={confirmRef}
        title="Excluir transação"
        description="Deseja realmente excluir esta transação? Esta ação não pode ser desfeita."
        showInput={false}
        confirmLabel="Excluir"
        onConfirm={handleConfirmRemove}
      />
    </Panel>
  );
};

export default TransactionsPage;
