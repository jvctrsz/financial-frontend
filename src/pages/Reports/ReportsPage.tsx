import { useState } from "react";
import { Panel, Tabs } from "@/components/ui";
import {
  getCurrentReferenceDate,
  getReferenceMonthQuery,
} from "@/utils/date";
import BillingReportTab from "./BillingReportTab";
import PeriodReportTab from "./PeriodReportTab";

const ReportsPage = () => {
  const [billingDate, setBillingDate] = useState(getCurrentReferenceDate);
  const billingMonth = getReferenceMonthQuery(billingDate);

  return (
    <Panel
      title="Relatórios"
      subtitle="Acompanhe o resultado do período atual e consulte suas faturas mensais."
      wrapperClassName="max-w-none p-6 shadow-card"
      className="flex flex-col gap-6"
    >
      <Tabs
        items={[
          {
            label: "Período",
            content: <PeriodReportTab />,
          },
          {
            label: "Faturas",
            content: (
              <BillingReportTab
                month={billingMonth}
                selectedDate={billingDate}
                onSelectedDateChange={setBillingDate}
              />
            ),
          },
        ]}
      />
    </Panel>
  );
};

export default ReportsPage;
