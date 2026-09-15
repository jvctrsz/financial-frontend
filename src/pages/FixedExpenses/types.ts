export type FixedExpensePaymentMethod = "CREDIT" | "DEBIT" | "PIX";

export interface FixedExpense {
  id: string;
  userId: string;
  categoryId: string;
  cardId: string | null;
  name: string;
  amount: string;
  paymentMethod: FixedExpensePaymentMethod;
  chargeDay: number;
  endMonth: string | null;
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

export interface CreateFixedExpensePayload {
  name: string;
  amount: number;
  categoryId: string;
  paymentMethod: FixedExpensePaymentMethod;
  chargeDay: number;
  cardId?: string | null;
  endMonth?: string | null;
  startInCurrentPeriod: boolean;
}

export interface FixedExpenseFormValues {
  name: string;
  amount: string;
  categoryId: string;
  paymentMethod: FixedExpensePaymentMethod;
  chargeDay: string;
  cardId: string;
  endMonth: string;
  startInCurrentPeriod: boolean;
}
