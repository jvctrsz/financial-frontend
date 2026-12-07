import { useRevalidateFinance } from "@/hooks/useRevalidateFinance";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { deleteTransaction } from "@/api/transactions";
import EmptyState from "@/components/domain/EmptyState/EmptyState";
import PageHeader from "@/components/domain/PageHeader/PageHeader";
import PeriodLabel from "@/components/domain/PeriodLabel/PeriodLabel";
import PeriodSelect from "@/components/domain/PeriodSelect/PeriodSelect";
import {
  AsyncState,
  AutoModal,
  Button,
  ConfirmModal,
  Panel,
} from "@/components/ui";
import { type AutoModalRef } from "@/components/ui/AutoModal/AutoModal";
import { type ConfirmModalRef } from "@/components/ui/ConfirmModal/types";
import { useTransactions } from "@/hooks/useTransactions";
import { type Transaction } from "@/types/api";
import { groupTransactionsByDate } from "@/utils/transactions";
import AddTransaction from "./AddTransaction";
import TransactionsGroup from "./components/TransactionsGroup/TransactionsGroup";
import TransactionsSummary from "./components/TransactionsSummary/TransactionsSummary";

const TransactionsPage = () => {
  const revalidateFinance = useRevalidateFinance();
  const addModalRef = useRef<AutoModalRef>(null);
  const confirmRef = useRef<ConfirmModalRef<Transaction>>(null);
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>();
  const {
    data: transactions = [],
    error,
    isLoading,
    balanceReport,
    hasNoPeriod,
    periodId,
    mutate,
  } = useTransactions(selectedPeriodId);
  const isCurrentPeriod = periodId === balanceReport?.periodId;

  const handleConfirmRemove = async (transaction: Transaction) => {
    await deleteTransaction(transaction.id);
    toast.success("Transação excluída com sucesso.");
    await revalidateFinance();
  };

  const transactionGroups = groupTransactionsByDate(transactions);

  return (
    <Panel
      surface={false}
      wrapperClassName="max-w-none p-0"
      className="flex flex-col gap-8"
    >
      <PageHeader
        title="Lançamentos"
        subtitle={
          isCurrentPeriod && balanceReport ? (
            <PeriodLabel
              start={balanceReport.periodStart}
              end={balanceReport.periodEnd}
            />
          ) : undefined
        }
        actions={
          !hasNoPeriod && (
            <>
              <PeriodSelect value={periodId} onChange={setSelectedPeriodId} />
              <Button
                type="button"
                className="self-end"
                onClick={() => addModalRef.current?.show()}
              >
                Novo lançamento
              </Button>
            </>
          )
        }
      />

      {hasNoPeriod ? (
        <EmptyState
          title="Nenhum período aberto."
          message="Cadastre seu salário para abrir o primeiro período e começar a lançar."
          action={
            <Link to="/salarios" className="font-semibold text-primary">
              Cadastrar salário
            </Link>
          }
        />
      ) : (
        <AsyncState
          isLoading={isLoading}
          hasError={!!error}
          onRetry={() => void mutate()}
          loadingVariant="list"
          className="flex flex-col gap-8"
        >
          {transactions.length === 0 && (
            <EmptyState
              title="Nenhum lançamento neste período."
              message="Adicione um lançamento para acompanhar suas movimentações."
            />
          )}

          {transactions.length > 0 && (
            <>
              <TransactionsSummary transactions={transactions} />
              <div className="flex flex-col gap-4">
                {transactionGroups.map((transactionGroup) => (
                  <TransactionsGroup
                    key={transactionGroup.key}
                    group={transactionGroup}
                    onRemove={(transaction) =>
                      confirmRef.current?.show(transaction)
                    }
                  />
                ))}
              </div>
            </>
          )}
        </AsyncState>
      )}

      <AutoModal ref={addModalRef}>
        <AddTransaction />
      </AutoModal>
      <ConfirmModal
        ref={confirmRef}
        title="Excluir transação"
        description={(transaction) =>
          transaction.fixedExpenseId
            ? "Esta é uma ocorrência de gasto fixo. Só ela será excluída; o gasto fixo continua gerando as próximas. Esta ação não pode ser desfeita."
            : "Deseja realmente excluir esta transação? Esta ação não pode ser desfeita."
        }
        showInput={false}
        confirmLabel="Excluir"
        onConfirm={handleConfirmRemove}
      />
    </Panel>
  );
};

export default TransactionsPage;
