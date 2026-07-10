import { useRef, useState } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { AutoModal, Button, Input, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { useIncomes } from "@/hooks/useIncomes";
import AddIncome from "./AddIncome";
import IncomeRow from "./IncomeRow";
import {
  getCurrentReferenceDate,
  getReferenceMonthQuery,
} from "./utils/functions";

const IncomesPage = () => {
  const addModalRef = useRef<AutoModalRef>(null);
  const [selectedDate, setSelectedDate] = useState(getCurrentReferenceDate);
  const selectedMonth = getReferenceMonthQuery(selectedDate);
  const {
    data: incomes = [],
    error,
    isLoading,
    mutate,
  } = useIncomes(selectedMonth);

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
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col"
    >
      {incomes.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-10 text-center text-sm text-app-text-secondary">
          Nenhuma entrada cadastrada para este mês.
        </p>
      )}

      {incomes.length > 0 &&
        incomes.map((income) => (
          <IncomeRow key={income.id} income={income} />
        ))}
      <AutoModal ref={addModalRef}>
        <AddIncome mutate={mutate} />
      </AutoModal>
    </Panel>
  );
};

export default IncomesPage;
