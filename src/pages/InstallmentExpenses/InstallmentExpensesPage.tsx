import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { AutoModal, Button, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { useInstallmentExpenses } from "@/hooks/useInstallmentExpenses";
import AddInstallmentExpense from "./AddInstallmentExpense";
import InstallmentExpenseRow from "./InstallmentExpenseRow";

const InstallmentExpensesPage = () => {
  const addModalRef = useRef<AutoModalRef>(null);
  const {
    data: installmentExpenses = [],
    error,
    isLoading,
    mutate,
  } = useInstallmentExpenses();

  return (
    <Panel
      title="Gastos parcelados"
      subtitle="Acompanhe compras divididas em parcelas e os lançamentos futuros gerados por elas."
      actions={
        <Button type="button" onClick={() => addModalRef.current?.show()}>
          <PlusIcon className="size-4" />
          Novo gasto
        </Button>
      }
      isLoading={isLoading}
      hasError={!!error}
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col"
    >
      {installmentExpenses.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-10 text-center text-sm text-app-text-secondary">
          Nenhum gasto parcelado cadastrado ainda.
        </p>
      )}

      {installmentExpenses.length > 0 &&
        installmentExpenses.map((installmentExpense) => (
          <InstallmentExpenseRow
            key={installmentExpense.id}
            installmentExpense={installmentExpense}
          />
        ))}
      <AutoModal ref={addModalRef}>
        <AddInstallmentExpense mutate={mutate} />
      </AutoModal>
    </Panel>
  );
};

export default InstallmentExpensesPage;
