import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { AutoModal, Button, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { useFixedExpenses } from "@/hooks/useFixedExpenses";
import { useTransactions } from "@/hooks/useTransactions";
import AddFixedExpense from "./AddFixedExpense";
import FixedExpenseListItem from "./FixedExpenseListItem";
import { getTransactionByFixedExpenseId } from "./utils/functions";

const FixedExpensesPage = () => {
  const addModalRef = useRef<AutoModalRef>(null);
  const {
    data: fixedExpenses = [],
    error: fixedExpensesError,
    isLoading: isFixedExpensesLoading,
    mutate,
  } = useFixedExpenses();
  const {
    data: transactions = [],
    error: transactionsError,
    isLoading: isTransactionsLoading,
  } = useTransactions();

  return (
    <Panel
      title="Gastos fixos"
      subtitle="Acompanhe despesas recorrentes, cartões vinculados e vigência de cada compromisso."
      actions={
        <Button type="button" onClick={() => addModalRef.current?.show()}>
          <PlusIcon className="size-4" />
          Novo gasto fixo
        </Button>
      }
      isLoading={isFixedExpensesLoading || isTransactionsLoading}
      hasError={!!fixedExpensesError || !!transactionsError}
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col"
    >
      {fixedExpenses.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-10 text-center text-sm text-app-text-secondary">
          Nenhum gasto fixo cadastrado ainda.
        </p>
      )}

      {fixedExpenses.length > 0 &&
        fixedExpenses.map((fixedExpense) => (
          <FixedExpenseListItem
            key={fixedExpense.id}
            fixedExpense={fixedExpense}
            currentTransaction={getTransactionByFixedExpenseId(
              transactions,
              fixedExpense.id,
            )}
          />
        ))}
      <AutoModal ref={addModalRef}>
        <AddFixedExpense mutate={mutate} />
      </AutoModal>
    </Panel>
  );
};

export default FixedExpensesPage;