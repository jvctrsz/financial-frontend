import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { AutoModal, Button, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { useCards } from "@/hooks/useCards";
import { useCategoryOptions } from "@/hooks/useCategoryOptions";
import { useTransactions } from "@/hooks/useTransactions";
import AddTransaction from "./AddTransaction";
import TransactionRow from "./TransactionRow";

const TransactionsPage = () => {
  const addModalRef = useRef<AutoModalRef>(null);
  const { data: cards = [] } = useCards();
  const { options: categoryOptions } = useCategoryOptions();
  const {
    data: transactions = [],
    error,
    isLoading,
    mutate,
  } = useTransactions();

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
          />
        ))}
      <AutoModal ref={addModalRef}>
        <AddTransaction mutate={mutate} />
      </AutoModal>
    </Panel>
  );
};

export default TransactionsPage;
