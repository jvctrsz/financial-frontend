import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { AutoModal, Button, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { useAsideExpenses } from "@/hooks/useAsideExpenses";
import AddAsideExpense from "./AddAsideExpense";
import AsideExpenseRow from "./AsideExpenseRow";

const AsideExpensesPage = () => {
  const addModalRef = useRef<AutoModalRef>(null);
  const {
    data: asideExpenses = [],
    error,
    isLoading,
    mutate,
  } = useAsideExpenses();

  return (
    <Panel
      title="Gastos à parte"
      subtitle="Acompanhe valores reservados que reduzem diretamente o saldo disponível."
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
      {asideExpenses.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-10 text-center text-sm text-app-text-secondary">
          Nenhum gasto à parte cadastrado ainda.
        </p>
      )}

      {asideExpenses.length > 0 &&
        asideExpenses.map((asideExpense) => (
          <AsideExpenseRow
            key={asideExpense.id}
            asideExpense={asideExpense}
          />
        ))}
      <AutoModal ref={addModalRef}>
        <AddAsideExpense mutate={mutate} />
      </AutoModal>
    </Panel>
  );
};

export default AsideExpensesPage;
