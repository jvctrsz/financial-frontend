export interface Income {
  id: string;
  userId: string;
  amount: string;
  description: string;
  month: string;
  includeInBalance: boolean;
  createdAt: string;
  deletedAt: string | null;
}

export interface CreateIncomePayload {
  description: string;
  amount: number;
  month: string;
  includeInBalance: boolean;
}

export interface IncomeFormValues {
  description: string;
  amount: string;
  month: string;
  includeInBalance: boolean;
}
