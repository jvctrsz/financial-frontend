import { type Transaction } from "@/types/api";

export type TransactionTypeMap<Value> = Record<Transaction["type"], Value>;
