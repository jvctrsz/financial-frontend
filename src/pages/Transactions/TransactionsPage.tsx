import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { deleteTransaction } from "@/api/transactions";
import { AutoModal, Button, ConfirmModal, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { type ConfirmModalRef } from "@/components/ui/ConfirmModal/types";
import { useCards } from "@/hooks/useCards";
import { useCategoryOptions } from "@/hooks/useCategoryOptions";
import { useTransactions } from "@/hooks/useTransactions";
import treatGenericError from "@/utils/treatGenericError";
import AddTransaction from "./AddTransaction";
import TransactionRow from "./TransactionRow";

const TransactionsPage = () => {
  const addModalRef = useRef<AutoModalRef>(null);
  const confirmRef = useRef<ConfirmModalRef<string>>(null);
  const { data: cards = [] } = useCards();
  const { options: categoryOptions } = useCategoryOptions();
  const {
    data: transactions = [],
    error,
    isLoading,
    mutate,
  } = useTransactions();

  const handleConfirmRemove = async (transactionId: string) => {
    const transaction = transactions.find(
      (transaction) => transaction.id === transactionId,
    );

    if (!transaction) return;

    try {
      await deleteTransaction(transaction.id);
      toast.success("Transação excluída com sucesso.");
      await mutate();
    } catch (error) {
      treatGenericError(error);
    }
  };

  return (
    <Panel
      title="Transações"
      subtitle="Acompanhe as movimentações do período atual em uma visão consolidada."
      actions={
        <Button type="button" onClick={() => addModalRef.current?.show()}>
          <PlusIcon className="size-4" />
          Nova transação
        </Button>
      }
      isLoading={isLoading}
      hasError={!!error}
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col"
    >
      {transactions.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-10 text-center text-sm text-app-text-secondary">
          Nenhuma transação cadastrada neste período.
        </p>
      )}

      {transactions.length > 0 &&
        transactions.map((transaction) => (
          <TransactionRow
            key={transaction.id}
            transaction={transaction}
            categoryName={
              categoryOptions.find(
                (categoryOption) =>
                  categoryOption.value === transaction.categoryId,
              )?.label ?? "Categoria não encontrada"
            }
            cardName={
              cards.find((card) => card.id === transaction.cardId)?.name
            }
            onRemove={() => confirmRef.current?.show(transaction.id)}
          />
        ))}
      <AutoModal ref={addModalRef}>
        <AddTransaction mutate={mutate} />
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
