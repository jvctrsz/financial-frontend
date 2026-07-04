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

export const getSalaries = async () => {
  const { data } = await api.get<Salary[]>("/salaries");
  return data;
};

export const getCurrentSalary = async () => {
  const { data } = await api.get<Salary>("/salaries/current");
  return data;
};

export const deleteSalary = async (id: string) => {
  const { data } = await api.delete<Salary>(`/salaries/${id}`);
  return data;
};
