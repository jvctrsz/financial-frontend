export interface PeriodReportTotals {
  salary: number;
  incomes: number;
  transactions: number;
  asideExpenses: number;
  available: number;
}

export interface PeriodReportCategory {
  category: string;
  total: number;
  children: {
    subcategory: string;
    total: number;
  }[];
}

export interface PeriodReport {
  period: {
    id: string;
    referenceMonth: string;
    startedAt: string;
    endedAt: string | null;
  };
  totals: PeriodReportTotals;
  byCategory: PeriodReportCategory[];
}

export interface BillingTransaction {
  id: string;
  description: string;
  amount: number;
  transactionDate: string;
  billingDate: string;
}

export interface BillingCard {
  cardId: string;
  cardName: string;
  total: number;
  transactions: BillingTransaction[];
}

export interface BillingReport {
  month: string;
  total: number;
  cards: BillingCard[];
}
