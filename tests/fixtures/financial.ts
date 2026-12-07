import type { BalanceReport, Card, CategoryTreeNode, CurrentUser, SalaryWithPeriods, Transaction } from "../../src/types/api.ts";
import type { BillingReport, PeriodReport } from "../../src/pages/Reports/types.ts";

// Dados inteiramente artificiais. Nunca importar este arquivo em src/.
const userId = "00000000-0000-4000-8000-000000000001";
const periodId = "00000000-0000-4000-8000-000000000002";
const createdAt = "2026-09-07T12:00:00.000Z";

export const user: CurrentUser = {
  id: userId,
  name: "Pessoa de Teste",
  email: "redesign@example.invalid",
  createdAt,
};

export const cards: Card[] = [
  { id: "00000000-0000-4000-8000-000000000011", userId, name: "Cartão Teste A", closingDay: 12, isDefault: true, createdAt, updatedAt: createdAt },
  { id: "00000000-0000-4000-8000-000000000012", userId, name: "Cartão Teste B", closingDay: 25, isDefault: false, createdAt, updatedAt: createdAt },
];

export const categories: CategoryTreeNode[] = [
  { id: "00000000-0000-4000-8000-000000000020", name: "Grupo de teste", children: [
    { id: "00000000-0000-4000-8000-000000000021", name: "Categoria de teste" },
  ] },
];

const transactionCategory = {
  ...categories[0].children[0],
  parent: { id: categories[0].id, name: categories[0].name },
};

export const transactions: Transaction[] = [
  { id: "00000000-0000-4000-8000-000000000031", userId, categoryId: categories[0].children[0].id, category: transactionCategory, cardId: null, card: null, periodId, installmentExpenseId: null, installmentNumber: null, fixedExpenseId: null, type: "PIX", amount: "125.50", description: "Compra comum de teste", transactionDate: "2026-09-15", billingDate: "2026-09-15", paid: null, deletedAt: null, createdAt },
  { id: "00000000-0000-4000-8000-000000000032", userId, categoryId: categories[0].children[0].id, category: transactionCategory, cardId: null, card: null, periodId, installmentExpenseId: null, installmentNumber: null, fixedExpenseId: "00000000-0000-4000-8000-000000000041", type: "DEBIT", amount: "200.00", description: "Despesa fixa paga de teste", transactionDate: "2026-09-14", billingDate: "2026-09-14", paid: true, deletedAt: null, createdAt },
  { id: "00000000-0000-4000-8000-000000000033", userId, categoryId: categories[0].children[0].id, category: transactionCategory, cardId: null, card: null, periodId, installmentExpenseId: null, installmentNumber: null, fixedExpenseId: "00000000-0000-4000-8000-000000000042", type: "PIX", amount: "75.00", description: "Despesa fixa pendente de teste", transactionDate: "2026-09-13", billingDate: "2026-09-13", paid: false, deletedAt: null, createdAt },
  { id: "00000000-0000-4000-8000-000000000034", userId, categoryId: categories[0].children[0].id, category: transactionCategory, cardId: cards[0].id, card: { id: cards[0].id, name: cards[0].name }, periodId, installmentExpenseId: "00000000-0000-4000-8000-000000000051", installmentNumber: 2, fixedExpenseId: null, type: "CREDIT", amount: "150.00", description: "Compra parcelada de teste", transactionDate: "2026-08-10", billingDate: "2026-09-10", paid: null, deletedAt: null, createdAt },
  { id: "00000000-0000-4000-8000-000000000035", userId, categoryId: categories[0].children[0].id, category: transactionCategory, cardId: cards[1].id, card: { id: cards[1].id, name: cards[1].name }, periodId, installmentExpenseId: null, installmentNumber: null, fixedExpenseId: null, type: "CREDIT", amount: "49.50", description: "Compra no cartão secundário de teste", transactionDate: "2026-09-09", billingDate: "2026-09-09", paid: null, deletedAt: null, createdAt },
];

export const positiveBalance: BalanceReport = {
  available: 2000, periodId, periodStart: "2026-09-07", periodEnd: null,
};

export const salaries: SalaryWithPeriods[] = [
  { id: "00000000-0000-4000-8000-000000000061", userId, amount: "2400.00", paidAt: "2026-09-07", createdAt, periods: [{ id: periodId, startedAt: "2026-09-07", endedAt: null, referenceMonth: "2026-09-01" }] },
  { id: "00000000-0000-4000-8000-000000000062", userId, amount: "2400.00", paidAt: "2026-08-07", createdAt, periods: [{ id: "00000000-0000-4000-8000-000000000003", startedAt: "2026-08-07", endedAt: "2026-09-06", referenceMonth: "2026-08-01" }] },
];

export const positivePeriod: PeriodReport = {
  period: { id: periodId, referenceMonth: "2026-09", startedAt: "2026-09-07", endedAt: null },
  totals: { salary: 2400, incomes: 350, transactions: 600, asideExpenses: 150, available: 2000 },
  byCategory: [{ category: categories[0].name, total: 600, children: [{ subcategory: categories[0].children[0].name, total: 600 }] }],
};

export const negativeBalance: BalanceReport = { ...positiveBalance, available: -200 };
export const negativePeriod: PeriodReport = {
  ...positivePeriod,
  totals: { ...positivePeriod.totals, salary: 200, available: -200 },
};

export const billing: BillingReport = {
  month: "2026-09",
  total: 199.5,
  cards: [
    { cardId: cards[0].id, cardName: cards[0].name, total: 150, transactions: [{ id: transactions[3].id, description: transactions[3].description, amount: 150, transactionDate: "2026-08-10", billingDate: "2026-09-10" }] },
    { cardId: cards[1].id, cardName: cards[1].name, total: 49.5, transactions: [{ id: transactions[4].id, description: transactions[4].description, amount: 49.5, transactionDate: "2026-09-09", billingDate: "2026-09-09" }] },
  ],
};
export const emptyBilling: BillingReport = { month: "2026-10", total: 0, cards: [] };

export const scenarios = {
  positive: { balance: positiveBalance, period: positivePeriod },
  negative: { balance: negativeBalance, period: negativePeriod },
};
