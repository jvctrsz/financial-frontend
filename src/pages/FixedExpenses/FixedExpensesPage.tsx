import { PlusIcon } from "@heroicons/react/24/outline";
import { Button, Panel } from "@/components/ui";
import { useFixedExpenses } from "@/hooks/useFixedExpenses";
import { useTransactions } from "@/hooks/useTransactions";
import FixedExpenseListItem from "./FixedExpenseListItem";
import { getTransactionByFixedExpenseId } from "./utils/functions";

const FixedExpensesPage = () => {
  const {
    data: fixedExpenses = [],
    error: fixedExpensesError,
    isLoading: isFixedExpensesLoading,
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
        <Button type="button" disabled>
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
    </Panel>
  );
};

export default FixedExpensesPage;