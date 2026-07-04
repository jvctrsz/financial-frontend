import { useRef } from "react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { AutoModal, Button, Panel } from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { useTransactions } from "@/hooks/useTransactions";
import { type Transaction } from "@/types/api";
import { cn } from "@/utils/cn";
import { formatCurrency } from "@/utils/currency";
import AddTransaction from "./AddTransaction";

const TRANSACTION_TYPE_LABEL: Record<Transaction["type"], string> = {
  CREDIT: "Crédito",
  DEBIT: "Débito",
  PIX: "PIX",
};

const TransactionsPage = () => {
  const addModalRef = useRef<AutoModalRef>(null);
  const {
    data: transactions = [],
    error,
    isLoading,
    mutate,
  } = useTransactions();

  return (
    <Panel
      title="Transações"
      subtitle="Acompanhe as movimentações do período atual em uma visão consolidada."
      actions={
        <Button type="button" onClick={() => addModalRef.current?.show()}>
          <PlusIcon className="size-4" />
          Nova transação
        </Button>
      }
      isLoading={isLoading}
      hasError={!!error}
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col gap-3"
    >
      {transactions.length === 0 && (
        <p className="flex flex-col items-center gap-4 p-10 text-center text-sm text-app-text-secondary">
          Nenhuma transação cadastrada neste período.
        </p>
      )}

      {transactions.length > 0 &&
        transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex flex-col gap-3 rounded-2xl border border-app-border bg-surface p-4 shadow-card md:flex-row md:items-center"
          >
            <div className="flex flex-1 flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-sm font-semibold text-app-text">
                  {transaction.description}
                </strong>
                <span className="rounded-full bg-app-bg px-2.5 py-1 text-xs font-semibold text-app-text-secondary">
                  {TRANSACTION_TYPE_LABEL[transaction.type]}
                </span>
              </div>
              <span className="text-xs text-app-text-secondary">
                Categoria {transaction.categoryId}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 md:flex-col md:items-end">
              <strong className="text-sm font-bold text-danger">
                - {formatCurrency(transaction.amount)}
              </strong>
              {transaction.paid !== null && (
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-semibold",
                    transaction.paid
                      ? "bg-success-soft text-success"
                      : "bg-warning-soft text-warning",
                  )}
                >
                  {transaction.paid ? "Pago" : "Pendente"}
                </span>
              )}
            </div>
          </div>
        ))}
      <AutoModal ref={addModalRef}>
        <AddTransaction mutate={mutate} />
      </AutoModal>
    </Panel>
  );
};

export default TransactionsPage;
