import useSWR from "swr";
import { keys } from "@/api/keys";
import { type BillingReport } from "@/pages/Reports/types";

export const useBillingReport = (month: string) => {
  return useSWR<BillingReport>(keys.billing(month));
};
