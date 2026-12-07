import api from "./client";
import {
  type CreateSalaryResponse,
  type Salary,
} from "@/types/api";

export interface SalaryPayload {
  amount: number;
  paidAt: string;
}

export const createSalary = async (payload: SalaryPayload) => {
  const { data } = await api.post<CreateSalaryResponse>("/salaries", payload);
  return data;
};

export const deleteSalary = async (id: string) => {
  const { data } = await api.delete<Salary>(`/salaries/${id}`);
  return data;
};
