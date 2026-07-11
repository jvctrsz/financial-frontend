import useSWR from "swr";
import { type BillingReport } from "../types";

export const useBillingReport = (month: string) => {
  return useSWR<BillingReport>(`/reports/billing?month=${month}`);
};
