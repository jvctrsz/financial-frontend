import {
  ArrowDownIcon,
  ArrowUpIcon,
  ClipboardDocumentListIcon,
  CreditCardIcon,
} from "@heroicons/react/24/outline";
import { type ReactNode } from "react";
import { type BalanceReport, type Card } from "@/types/api";
import { formatCurrency } from "@/utils/currency";

export interface HomeSummaryCardData {
  icon: ReactNode;
  title: string;
  value: string;
  helper: string;
  iconClassName: string;
  valueClassName?: string;
}

interface GetHomeSummaryCardsParams {
  balanceReport?: BalanceReport;
  totalSpent: number;
  transactionsCount: number;
  cardsCount: number;
  defaultCard?: Card;
}

export const getHomeSummaryCards = ({
  balanceReport,
  totalSpent,
  transactionsCount,
  cardsCount,
  defaultCard,
}: GetHomeSummaryCardsParams): HomeSummaryCardData[] => {
  return [
    {
      title: "Saldo disponivel",
      value: formatCurrency(balanceReport?.available ?? 0),
      helper: balanceReport?.periodId
        ? "Relatorio do período atual"
        : "Período atual não encontrado",
      icon: <ArrowDownIcon className="size-5" />,
      iconClassName: "bg-success-soft text-success",
      valueClassName: "text-success",
    },
    {
      title: "Gastos do período",
      value: formatCurrency(totalSpent),
      helper: "Total consumido no período",
      icon: <ArrowUpIcon className="size-5" />,
      iconClassName: "bg-danger-soft text-danger",
      valueClassName: "text-danger",
    },
    {
      title: "Transações",
      value: String(transactionsCount),
      helper: "Registros no período atual",
      icon: <ClipboardDocumentListIcon className="size-5" />,
      iconClassName: "bg-warning-soft text-warning",
      valueClassName: "text-app-text",
    },
    {
      title: "Cartões cadastrados",
      value: String(cardsCount),
      helper: defaultCard
        ? `Padrão: ${defaultCard.name}`
        : "Nenhum cartão padrão",
      icon: <CreditCardIcon className="size-5" />,
      iconClassName: "bg-primary-soft text-primary",
      valueClassName: "text-app-text",
    },
  ];
};
