import useSWR from "swr";
import { keys } from "@/api/keys";
import { type SalaryWithPeriods } from "@/types/api";

export const useSalaries = () => {
  return useSWR<SalaryWithPeriods[]>(keys.salaries);
};
