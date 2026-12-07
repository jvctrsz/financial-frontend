import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { useRef, useState } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { deleteAsideExpense, finishAsideExpense } from "@/api/asideExpenses";
import { AsyncState, AutoModal, Button, ConfirmModal, Input, Panel } from "@/components/ui";
import { monthToApi } from "@/utils/date";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { type ConfirmModalRef } from "@/components/ui/ConfirmModal/types";
import { useAsideExpenses } from "@/hooks/useAsideExpenses";
import AddAsideExpense from "./AddAsideExpense";
import AsideExpenseRow from "./AsideExpenseRow";

const AsideExpensesPage = () => {
  const revalidateFinance = useRevalidateFinance();
  const addModalRef = useRef<AutoModalRef>(null);
  const finishConfirmRef = useRef<ConfirmModalRef<string>>(null);
  const [finishMonth, setFinishMonth] = useState("");
  const removeConfirmRef = useRef<ConfirmModalRef<string>>(null);
  const {
    data: asideExpenses = [],
    error,
    isLoading,
    mutate,
  } = useAsideExpenses();

  const handleConfirmFinish = async (asideExpenseId: string) => {
    await finishAsideExpense(
      asideExpenseId,
      finishMonth ? monthToApi(finishMonth) : undefined,
    );
    toast.success("Recorrência finalizada com sucesso.");
    await revalidateFinance();
  };

  const handleConfirmRemove = async (asideExpenseId: string) => {
    const asideExpense = asideExpenses.find(
      (asideExpense) => asideExpense.id === asideExpenseId,
    );

    if (!asideExpense) return;

    await deleteAsideExpense(asideExpense.id);
    toast.success("Gasto à parte removido com sucesso.");
    await revalidateFinance();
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
      wrapperClassName="max-w-none"
    >
      <AsyncState
        isLoading={isLoading}
        hasError={!!error}
        onRetry={() => void mutate()}
        className="flex flex-col"
      >
        {asideExpenses.length === 0 && (
          <p className="flex flex-col items-center gap-4 p-4 text-center text-sm text-app-text-secondary">
            Nenhum gasto à parte cadastrado ainda.
          </p>
        )}

        {asideExpenses.length > 0 &&
          asideExpenses.map((asideExpense) => (
            <AsideExpenseRow
              key={asideExpense.id}
              asideExpense={asideExpense}
              onFinish={() => {
                setFinishMonth("");
                finishConfirmRef.current?.show(asideExpense.id);
              }}
              onRemove={() => removeConfirmRef.current?.show(asideExpense.id)}
            />
          ))}
      </AsyncState>
      <AutoModal ref={addModalRef}>
        <AddAsideExpense />
      </AutoModal>
      <ConfirmModal
        ref={finishConfirmRef}
        mode="warning"
        title="Finalizar recorrência"
        description="Deseja encerrar esta recorrência? Sem mês escolhido, ela termina no mês atual. Os meses já calculados no histórico não serão afetados; apenas os períodos futuros deixarão de considerar este gasto."
        showInput={false}
        confirmLabel="Finalizar"
        onConfirm={handleConfirmFinish}
      >
        <Input
          name="finish-month"
          label="Mês de encerramento (opcional)"
          type="month"
          value={finishMonth}
          onChange={(event) => setFinishMonth(event.target.value)}
        />
      </ConfirmModal>
      <ConfirmModal
        ref={removeConfirmRef}
        title="Remover gasto à parte"
        description="Deseja realmente remover este gasto à parte? A exclusão vale para os próximos períodos, enquanto o histórico já calculado será preservado."
        showInput={false}
        confirmLabel="Remover"
        onConfirm={handleConfirmRemove}
      />
    </Panel>
  );
};

export default AsideExpensesPage;
