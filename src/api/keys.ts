export const keys = {
  asideExpenses: "/aside-expenses",
  balance: "/reports/balance",
  billing: (month: string) => `/reports/billing?month=${month}`,
  cards: "/cards",
  categories: "/categories",
  currentUser: "/users/me",
  fixedExpenses: "/fixed-expenses",
  incomes: (month: string) => `/incomes?month=${month}`,
  installmentExpenses: "/installment-expenses",
  period: (periodId: string) => `/reports/period/${periodId}`,
  salaries: "/salaries",
  transactions: (periodId: string) => `/transactions?periodId=${periodId}`,
};

export const FINANCE_PREFIXES = [
  "/transactions",
  "/reports",
  "/fixed-expenses",
  "/installment-expenses",
  "/aside-expenses",
  "/incomes",
  "/salaries",
  "/cards",
];
