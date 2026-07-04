import useSWR from "swr";
import { type Salary } from "@/types/api";

export const useSalaries = () => {
  return useSWR<Salary[]>("/salaries");
};
