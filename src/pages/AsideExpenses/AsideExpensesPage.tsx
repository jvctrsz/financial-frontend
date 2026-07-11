import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { finishAsideExpense } from "@/api/asideExpenses";
import { AutoModal, Button, ConfirmModal, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { type ConfirmModalRef } from "@/components/ui/ConfirmModal/types";
import { useAsideExpenses } from "@/hooks/useAsideExpenses";
import treatGenericError from "@/utils/treatGenericError";
import AddAsideExpense from "./AddAsideExpense";
import AsideExpenseRow from "./AsideExpenseRow";

const AsideExpensesPage = () => {
  const addModalRef = useRef<AutoModalRef>(null);
  const finishConfirmRef = useRef<ConfirmModalRef<string>>(null);
  const {
    data: asideExpenses = [],
    error,
    isLoading,
    mutate,
  } = useAsideExpenses();

  const handleConfirmFinish = async (asideExpenseId: string) => {
    try {
      await finishAsideExpense(asideExpenseId);
      toast.success("Recorrência finalizada com sucesso.");
      await mutate();
    } catch (error) {
      treatGenericError(error);
    }
  };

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
            onFinish={() => finishConfirmRef.current?.show(asideExpense.id)}
          />
        ))}
      <AutoModal ref={addModalRef}>
        <AddAsideExpense mutate={mutate} />
      </AutoModal>
      <ConfirmModal
        ref={finishConfirmRef}
        mode="warning"
        title="Finalizar recorrência"
        description="Deseja encerrar esta recorrência no mês atual? Os meses já calculados no histórico não serão afetados; apenas os períodos futuros deixarão de considerar este gasto."
        showInput={false}
        confirmLabel="Finalizar"
        onConfirm={handleConfirmFinish}
      />
    </Panel>
  );
};

export default AsideExpensesPage;
