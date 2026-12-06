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

export interface CategoryTreeNode extends Category {
  children: Category[];
}

export interface Salary {
  id: string;
  userId: string;
  amount: string;
  paidAt: string;
  createdAt: string;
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
export type InstallmentTemporalStatus =
  | "HISTORICAL"
  | "CURRENT_BILLING"
  | "FUTURE";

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
}

export interface InstallmentTransaction {
  id: string;
  installmentNumber: number | null;
  amount: string;
  transactionDate: string;
  billingDate: string;
  periodId: string | null;
  deletedAt: string | null;
  type: TransactionType;
  temporalStatus: InstallmentTemporalStatus;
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
  transactions: InstallmentTransaction[];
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
