import useSWR from "swr";
import { keys } from "@/api/keys";
import { type PeriodReport } from "@/pages/Reports/types";
import { useBalance } from "./useBalance";

// Sem periodId, usa o período atual.
export const usePeriodReport = (selectedPeriodId?: string) => {
  const balance = useBalance();
  const periodId = selectedPeriodId ?? balance.data?.periodId;

  const {
    data,
    error: periodError,
    isLoading: isPeriodLoading,
    mutate,
  } = useSWR<PeriodReport>(periodId ? keys.period(periodId) : null);

  return {
    data: data?.period.id === periodId ? data : undefined,
    error: balance.error ?? periodError,
    isLoading: balance.isLoading || (!!periodId && isPeriodLoading),
    mutate: async () => {
      await Promise.all([balance.mutate(), mutate()]);
    },
    hasNoPeriod: balance.hasNoPeriod,
  };
};
