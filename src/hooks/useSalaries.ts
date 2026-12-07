import useSWR from "swr";
import { keys } from "@/api/keys";
import { type Salary } from "@/types/api";

export const useSalaries = () => {
  return useSWR<Salary[]>(keys.salaries);
};
