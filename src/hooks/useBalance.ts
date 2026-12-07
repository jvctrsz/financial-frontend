import { AxiosError } from "axios";
import useSWR from "swr";
import { keys } from "@/api/keys";
import { type BalanceReport } from "@/types/api";

const isNoSalaryPeriod = (error: unknown) =>
  error instanceof AxiosError &&
  error.response?.data?.code === "NO_SALARY_PERIOD";

// Conta sem salário não é erro: é o estado de onboarding.
export const useBalance = () => {
  const { data, error, isLoading, mutate } = useSWR<BalanceReport>(
    keys.balance,
    { shouldRetryOnError: (requestError) => !isNoSalaryPeriod(requestError) },
  );
  const hasNoPeriod = isNoSalaryPeriod(error);

  return {
    data,
    error: hasNoPeriod ? undefined : error,
    hasNoPeriod,
    isLoading,
    mutate,
  };
};
