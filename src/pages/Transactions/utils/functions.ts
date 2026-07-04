import { type SelectOption } from "@/components/ui/Select";
import { type TransactionTypeMap } from "./types";

export const TRANSACTION_TYPE_LABEL: TransactionTypeMap<string> = {
  CREDIT: "Crédito",
  DEBIT: "Débito",
  PIX: "PIX",
};

export const TRANSACTION_TYPE_STYLES: TransactionTypeMap<string> = {
  CREDIT: "bg-primary-soft text-primary",
  DEBIT: "bg-danger-soft text-danger",
  PIX: "bg-success-soft text-success",
};

export const TRANSACTION_TYPE_OPTIONS: SelectOption[] =
  Object.entries(TRANSACTION_TYPE_LABEL).map(([value, label]) => ({
    value,
    label,
  }));
