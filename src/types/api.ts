export interface Card {
  id: string;
  name: string;
  closingDay: number;
  isDefault: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  userId: string;
  name: string;
  parentId: string | null;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryTreeNode {
  id: string;
  name: string;
  children: Pick<Category, "id" | "name">[];
}

export interface Salary {
  id: string;
  userId: string;
  amount: string;
  paidAt: string;
  createdAt: string;
}

export type PeriodSummary = Pick<
  FinancialPeriod,
  "id" | "startedAt" | "endedAt" | "referenceMonth"
>;

export interface SalaryWithPeriods extends Salary {
  periods: PeriodSummary[];
}

export interface FinancialPeriod {
  id: string;
  userId: string;
  salaryId: string;
  startedAt: string;
  endedAt: string | null;
  referenceMonth: string;
  createdAt: string;
}

export type TransactionType = "CREDIT" | "DEBIT" | "PIX";
export type InstallmentExpensePaymentMethod = "CREDIT_CARD" | "BOLETO";

export interface Transaction {
  id: string;
  userId: string;
  categoryId: string;
  cardId: string | null;
  periodId: string | null;
  installmentExpenseId: string | null;
  installmentNumber: number | null;
  fixedExpenseId: string | null;
  type: TransactionType;
  amount: string;
  description: string;
  transactionDate: string;
  billingDate: string;
  paid: boolean | null;
  deletedAt: string | null;
  createdAt: string;
  category: { id: string; name: string; parent: { id: string; name: string } | null };
  card: { id: string; name: string } | null;
}

export interface InstallmentExpense {
  id: string;
  userId: string;
  categoryId: string;
  cardId: string | null;
  paymentMethod: InstallmentExpensePaymentMethod;
  description: string;
  totalAmount: string;
  installmentAmount: string;
  totalInstallments: number;
  purchaseDate: string;
  startMonth: string;
  deletedAt: string | null;
  createdAt: string;
  category: {
    id: string;
    name: string;
  };
  card: {
    id: string;
    name: string;
  } | null;
}

export interface BalanceReport {
  available: number;
  periodId: string;
  periodStart: string;
  periodEnd: string | null;
}

export interface CreateSalaryResponse {
  salary: Salary;
  period: FinancialPeriod;
}

export interface CurrentUser {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface UpdateUserPayload {
  name?: string;
  email?: string;
  password?: string;
  currentPassword?: string;
}
