import { type InstallmentExpensePaymentMethod } from "@/types/api";

export interface InstallmentExpenseFormValues {
  description: string;
  totalAmount: string;
  installmentAmount: string;
  totalInstallments: string;
  paymentMethod: InstallmentExpensePaymentMethod | "";
  categoryId: string;
  cardId: string;
}
