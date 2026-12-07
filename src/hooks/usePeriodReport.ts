import useSWR from "swr";
import { keys } from "@/api/keys";
import { type BalanceReport } from "@/types/api";
import { type PeriodReport } from "@/pages/Reports/types";

export const usePeriodReport = (periodId?: string) => {
  const {
    data: balanceReport,
    error: balanceError,
    isLoading: isBalanceLoading,
    mutate: mutateBalance,
  } = useSWR<BalanceReport>(periodId ? null : keys.balance);

  const currentPeriodId = periodId ?? balanceReport?.periodId;
  const {
    data,
    error: periodError,
    isLoading: isPeriodLoading,
    mutate: mutatePeriod,
  } = useSWR<PeriodReport>(
    currentPeriodId ? keys.period(currentPeriodId) : null,
  );

  return {
    data: data?.period.id === currentPeriodId ? data : undefined,
    error: balanceError ?? periodError,
    isLoading: isBalanceLoading || (!!currentPeriodId && isPeriodLoading),
    mutate: async () => {
      await Promise.all([mutateBalance(), mutatePeriod()]);
    },
  };
};
