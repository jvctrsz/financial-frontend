import { useRef, useState } from "react";
import { PlusIcon, WalletIcon } from "@heroicons/react/24/outline";
import { AutoModal, Badge, Button, Input, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { useIncomes } from "@/hooks/useIncomes";
import { formatCurrency } from "@/utils/currency";
import { formatDateWithMonthName } from "@/utils/date";
import AddIncome from "./AddIncome";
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
          <article
            key={income.id}
            className="flex w-full flex-col gap-3 border-b border-app-border p-4 last:border-b-0 md:flex-row md:items-center md:justify-between"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-success-soft text-success">
                <WalletIcon className="size-5" />
              </div>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="wrap-break-word text-sm font-semibold text-app-text">
                  {income.description}
                </span>
                <span className="text-xs text-app-text-secondary">
                  {formatDateWithMonthName(income.month)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 md:justify-end">
              <Badge color={income.includeInBalance ? "green" : "gray"}>
                {income.includeInBalance
                  ? "Incluído no saldo"
                  : "Não incluído no saldo"}
              </Badge>
              <strong className="text-sm font-bold text-success">
                + {formatCurrency(income.amount)}
              </strong>
            </div>
          </article>
        ))}
      <AutoModal ref={addModalRef}>
        <AddIncome mutate={mutate} />
      </AutoModal>
    </Panel>
  );
};

export default IncomesPage;
