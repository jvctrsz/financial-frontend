import api from "./client";
import {
  type BillingReport,
  type PeriodReport,
} from "@/pages/Reports/types";
import { type BalanceReport } from "@/types/api";
import treatGenericError from "@/utils/treatGenericError";

export const getCurrentBalance = async () => {
  try {
    const { data } = await api.get<BalanceReport>("/reports/balance");
    return data;
  } catch (error) {
    treatGenericError(error);
    throw error;
  }
};

export const getPeriodReport = async (periodId: string) => {
  try {
    const { data } = await api.get<PeriodReport>(
      `/reports/period/${periodId}`,
    );
    return data;
  } catch (error) {
    treatGenericError(error);
    throw error;
  }
};

export const getBillingReport = async (month: string) => {
  try {
    const { data } = await api.get<BillingReport>("/reports/billing", {
      params: { month },
    });
    return data;
  } catch (error) {
    treatGenericError(error);
    throw error;
  }
};
