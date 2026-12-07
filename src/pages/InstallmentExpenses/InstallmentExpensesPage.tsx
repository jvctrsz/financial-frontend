import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { deleteInstallmentExpense } from "@/api/installmentExpenses";
import { AutoModal, Button, ConfirmModal, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { type ConfirmModalRef } from "@/components/ui/ConfirmModal/types";
import { useInstallmentExpenses } from "@/hooks/useInstallmentExpenses";
import treatGenericError from "@/utils/treatGenericError";
import AddInstallmentExpense from "./AddInstallmentExpense";
import InstallmentExpenseRow from "./InstallmentExpenseRow";

const InstallmentExpensesPage = () => {
  const revalidateFinance = useRevalidateFinance();
  const addModalRef = useRef<AutoModalRef>(null);
  const confirmRef = useRef<ConfirmModalRef<string>>(null);
  const {
    data: installmentExpenses = [],
    error,
    isLoading,
    mutate,
  } = useInstallmentExpenses();

  const handleConfirmRemove = async (installmentExpenseId: string) => {
    const installmentExpense = installmentExpenses.find(
      (installmentExpense) => installmentExpense.id === installmentExpenseId,
    );

    if (!installmentExpense) return;

    try {
      await deleteInstallmentExpense(installmentExpense.id);
      toast.success("Gasto parcelado excluído com sucesso.");
      await revalidateFinance();
    } catch (error) {
      treatGenericError(error);
    }
  };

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
      onRetry={() => void mutate()}
      wrapperClassName="max-w-none"
      className="flex flex-col"
    >
      {installmentExpenses.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-4 text-center text-sm text-app-text-secondary">
          Nenhum gasto parcelado cadastrado ainda.
        </p>
      )}

      {installmentExpenses.length > 0 &&
        installmentExpenses.map((installmentExpense) => (
          <InstallmentExpenseRow
            key={installmentExpense.id}
            installmentExpense={installmentExpense}
            onRemove={() => confirmRef.current?.show(installmentExpense.id)}
          />
        ))}
      <AutoModal ref={addModalRef}>
        <AddInstallmentExpense />
      </AutoModal>
      <ConfirmModal
        ref={confirmRef}
        title="Excluir gasto parcelado"
        description="Deseja realmente excluir este gasto parcelado? As parcelas já lançadas serão preservadas; apenas parcelas futuras serão removidas."
        showInput={false}
        confirmLabel="Excluir"
        onConfirm={handleConfirmRemove}
      />
    </Panel>
  );
};

export default InstallmentExpensesPage;
