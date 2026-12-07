import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { deleteFixedExpense } from "@/api/fixedExpenses";
import { payTransaction } from "@/api/transactions";
import { AutoModal, Button, ConfirmModal, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { type ConfirmModalRef } from "@/components/ui/ConfirmModal/types";
import { useFixedExpenses } from "@/hooks/useFixedExpenses";
import { useTransactions } from "@/hooks/useTransactions";
import treatGenericError from "@/utils/treatGenericError";
import AddFixedExpense from "./AddFixedExpense";
import FixedExpenseRow from "./FixedExpenseRow";
import { getTransactionByFixedExpenseId } from "./utils/functions";

const FixedExpensesPage = () => {
  const revalidateFinance = useRevalidateFinance();
  const addModalRef = useRef<AutoModalRef>(null);
  const payConfirmRef = useRef<ConfirmModalRef<string>>(null);
  const removeConfirmRef = useRef<ConfirmModalRef<string>>(null);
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
    mutate: mutateTransactions,
  } = useTransactions();

  const handleConfirmPay = async (fixedExpenseId: string) => {
    const currentTransaction = getTransactionByFixedExpenseId(
      transactions,
      fixedExpenseId,
    );

    if (!currentTransaction) return;

    try {
      await payTransaction(currentTransaction.id);
      toast.success("Gasto fixo marcado como pago.");
      await revalidateFinance();
    } catch (error) {
      treatGenericError(error);
    }
  };

  const handleConfirmRemove = async (fixedExpenseId: string) => {
    const fixedExpense = fixedExpenses.find(
      (fixedExpense) => fixedExpense.id === fixedExpenseId,
    );

    if (!fixedExpense) return;

    try {
      await deleteFixedExpense(fixedExpense.id);
      toast.success("Gasto fixo excluído com sucesso.");
      await revalidateFinance();
    } catch (error) {
      treatGenericError(error);
    }
  };

  return (
    <Panel
      title="Gastos fixos"
      subtitle="Acompanhe despesas recorrentes, cartões vinculados e vigência de cada compromisso."
      actions={
        <Button type="button" onClick={() => addModalRef.current?.show()}>
          <PlusIcon className="size-4" />
          Novo gasto
        </Button>
      }
      isLoading={isFixedExpensesLoading || isTransactionsLoading}
      hasError={!!fixedExpensesError || !!transactionsError}
      onRetry={() => void Promise.all([mutate(), mutateTransactions()])}
      wrapperClassName="max-w-none"
      className="flex flex-col"
    >
      {fixedExpenses.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-4 text-center text-sm text-app-text-secondary">
          Nenhum gasto fixo cadastrado ainda.
        </p>
      )}

      {fixedExpenses.length > 0 &&
        fixedExpenses.map((fixedExpense) => (
          <FixedExpenseRow
            key={fixedExpense.id}
            fixedExpense={fixedExpense}
            currentTransaction={getTransactionByFixedExpenseId(
              transactions,
              fixedExpense.id,
            )}
            onPay={() => payConfirmRef.current?.show(fixedExpense.id)}
            onRemove={() => removeConfirmRef.current?.show(fixedExpense.id)}
          />
        ))}
      <AutoModal ref={addModalRef}>
        <AddFixedExpense />
      </AutoModal>
      <ConfirmModal
        ref={payConfirmRef}
        mode="success"
        title="Marcar como pago"
        description="Deseja marcar este gasto fixo como pago no período atual?"
        showInput={false}
        confirmLabel="Marcar como pago"
        onConfirm={handleConfirmPay}
      />
      <ConfirmModal
        ref={removeConfirmRef}
        title="Excluir gasto fixo"
        description="Deseja realmente excluir este gasto fixo? As transações passadas serão preservadas; apenas transações futuras ainda não lançadas serão removidas."
        showInput={false}
        confirmLabel="Excluir"
        onConfirm={handleConfirmRemove}
      />
    </Panel>
  );
};

export default FixedExpensesPage;
