import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { useRef, useState } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { deleteIncome } from "@/api/incomes";
import { AutoModal, Button, ConfirmModal, Input, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { type ConfirmModalRef } from "@/components/ui/ConfirmModal/types";
import { useIncomes } from "@/hooks/useIncomes";
import treatGenericError from "@/utils/treatGenericError";
import AddIncome from "./AddIncome";
import IncomeRow from "./IncomeRow";
import {
  getCurrentReferenceDate,
  getReferenceMonthQuery,
} from "./utils/functions";

const IncomesPage = () => {
  const revalidateFinance = useRevalidateFinance();
  const addModalRef = useRef<AutoModalRef>(null);
  const confirmRef = useRef<ConfirmModalRef<string>>(null);
  const [selectedDate, setSelectedDate] = useState(getCurrentReferenceDate);
  const selectedMonth = getReferenceMonthQuery(selectedDate);
  const {
    data: incomes = [],
    error,
    isLoading,
    mutate,
  } = useIncomes(selectedMonth);

  const handleConfirmRemove = async (incomeId: string) => {
    const income = incomes.find((income) => income.id === incomeId);

    if (!income) return;

    try {
      await deleteIncome(income.id);
      toast.success("Entrada removida com sucesso.");
      await revalidateFinance();
    } catch (error) {
      treatGenericError(error);
    }
  };

  return (
    <Panel
      title="Entradas"
      subtitle="Acompanhe receitas extras do mês e controle quais valores entram no saldo disponível."
      actions={
        <div className="flex items-center gap-2">
          <Input
            name="income-month"
            label="Mês"
            type="date"
            value={selectedDate}
            onChange={(event) => setSelectedDate(event.target.value)}
          />
          <Button
            type="button"
            className="self-end"
            onClick={() => addModalRef.current?.show()}
          >
            <PlusIcon className="size-4" />
            Nova entrada
          </Button>
        </div>
      }
      isLoading={isLoading}
      hasError={!!error}
      onRetry={() => void mutate()}
      wrapperClassName="max-w-none"
      className="flex flex-col"
    >
      {incomes.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-4 text-center text-sm text-app-text-secondary">
          Nenhuma entrada cadastrada para este mês.
        </p>
      )}

      {incomes.length > 0 &&
        incomes.map((income) => (
          <IncomeRow
            key={income.id}
            income={income}
            onRemove={() => confirmRef.current?.show(income.id)}
          />
        ))}
      <AutoModal ref={addModalRef}>
        <AddIncome />
      </AutoModal>
      <ConfirmModal
        ref={confirmRef}
        title="Remover entrada"
        description="Deseja realmente remover esta entrada?"
        showInput={false}
        confirmLabel="Remover"
        onConfirm={handleConfirmRemove}
      />
    </Panel>
  );
};

export default IncomesPage;
