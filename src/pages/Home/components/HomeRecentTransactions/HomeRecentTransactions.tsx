import { PlusIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import EmptyState from "@/components/domain/EmptyState/EmptyState";
import TransactionRow from "@/components/domain/TransactionRow/TransactionRow";
import { Button } from "@/components/ui";
import type { SelectOption } from "@/components/ui/Select";
import type { Card, Transaction } from "@/types/api";
import {
  getCardLabel,
  getCategoryLabel,
  getRecentTransactions,
} from "../../utils/functions";

interface HomeRecentTransactionsProps {
  cards: Card[];
  categoryOptions: SelectOption[];
  onCreate: () => void;
  transactions: Transaction[];
}

const HomeRecentTransactions = ({
  cards,
  categoryOptions,
  onCreate,
  transactions,
}: HomeRecentTransactionsProps) => {
  const recentTransactions = getRecentTransactions(transactions, 5);

  return (
    <section aria-labelledby="recent-title" className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <h2 id="recent-title" className="text-lg font-semibold text-ink">
          Últimos lançamentos
        </h2>
        <Link
          to="/transacoes"
          className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-olive-ink transition-colors hover:bg-olive-soft"
        >
          Ver todas
        </Link>
      </div>

      {recentTransactions.length === 0 && (
        <EmptyState
          title="Nenhum lançamento neste período."
          message="Adicione um lançamento para acompanhar suas movimentações."
        />
      )}

      {recentTransactions.length > 0 && (
        <div className="border-t border-border">
          {recentTransactions.map((transaction) => (
            <TransactionRow
              key={transaction.id}
              transaction={transaction}
              categoryName={getCategoryLabel(
                categoryOptions,
                transaction.categoryId,
              )}
              cardName={getCardLabel(cards, transaction.cardId)}
            />
          ))}
        </div>
      )}

      <Button type="button" onClick={onCreate}>
        <PlusIcon className="size-4" aria-hidden="true" />
        Novo lançamento
      </Button>
    </section>
  );
};

export default HomeRecentTransactions;
