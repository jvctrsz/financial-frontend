import { useSWRConfig } from "swr";
import { FINANCE_PREFIXES } from "@/api/keys";

// Toda escrita financeira mexe em saldo, fatura e listas de outras telas.
export const useRevalidateFinance = () => {
  const { mutate } = useSWRConfig();

  return () =>
    mutate(
      (key) =>
        typeof key === "string" &&
        FINANCE_PREFIXES.some((prefix) => key.startsWith(prefix)),
    );
};
