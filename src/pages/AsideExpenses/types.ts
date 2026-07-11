export interface AsideExpense {
  id: string;
  userId: string;
  description: string;
  amount: string;
  recurrent: boolean;
  startMonth: string;
  endMonth: string | null;
  createdAt: string;
  deletedAt: string | null;
}

export interface CreateAsideExpensePayload {
  description: string;
  amount: number;
  startMonth: string;
  endMonth?: string | null;
  recurrent: boolean;
}

export interface FinishAsideExpensePayload {
  endMonth?: string | null;
}

export interface AsideExpenseFormValues {
  description: string;
  amount: string;
  startMonth: string;
  recurrent: boolean;
  endMonth: string;
}
