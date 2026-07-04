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

export interface CreateSalaryResponse {
  salary: Salary;
  period: FinancialPeriod;
}
