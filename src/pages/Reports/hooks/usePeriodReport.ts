import useSWR from "swr";
import { type BalanceReport } from "@/types/api";
import { type PeriodReport } from "../types";

export const usePeriodReport = () => {
  const {
    data: balanceReport,
    error: balanceError,
    isLoading: isBalanceLoading,
  } = useSWR<BalanceReport>("/reports/balance");

  const periodId = balanceReport?.periodId;
  const {
    data,
    error: periodError,
    isLoading: isPeriodLoading,
  } = useSWR<PeriodReport>(
    periodId ? `/reports/period/${periodId}` : null,
  );

  return {
    data,
    error: balanceError ?? periodError,
    isLoading: isBalanceLoading || (!!periodId && isPeriodLoading),
  };
};
