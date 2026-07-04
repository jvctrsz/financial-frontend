import { type SelectOption } from "@/components/ui/Select";
import { type ThemeColors } from "@/utils/theme";
import { type TransactionTypeMap } from "./types";

export const TRANSACTION_TYPE_LABEL: TransactionTypeMap<string> = {
  CREDIT: "Crédito",
  DEBIT: "Débito",
  PIX: "PIX",
};

export const TRANSACTION_TYPE_COLORS: TransactionTypeMap<ThemeColors> = {
  CREDIT: "violet",
  DEBIT: "red",
  PIX: "green",
};

export const TRANSACTION_TYPE_OPTIONS: SelectOption[] =
  Object.entries(TRANSACTION_TYPE_LABEL).map(([value, label]) => ({
    value,
    label,
  }));
