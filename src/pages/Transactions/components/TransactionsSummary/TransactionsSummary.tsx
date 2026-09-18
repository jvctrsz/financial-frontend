import MoneyText from "@/components/domain/MoneyText/MoneyText";
import type { Transaction } from "@/types/api";
import { getTransactionAmountTotal } from "../../utils/functions";

interface TransactionsSummaryProps {
  transactions: Transaction[];
}

const TransactionsSummary = ({ transactions }: TransactionsSummaryProps) => {
  return (
    <section
      className="flex flex-col gap-2"
      aria-labelledby="transactions-total"
    >
      <h2 id="transactions-total" className="text-sm text-text-secondary">
        Saídas do período
      </h2>
      <MoneyText
        value={getTransactionAmountTotal(transactions)}
        tone="expense"
        sign="minus"
        className="font-display text-4xl font-semibold tracking-tight"
      />
    </section>
  );
};

export default TransactionsSummary;
