import { useState } from "react";
import PageHeader from "@/components/domain/PageHeader/PageHeader";
import { Panel, Tabs } from "@/components/ui";
import { getCurrentReferenceDate, getReferenceMonthQuery } from "@/utils/date";
import BillingReportTab from "./BillingReportTab";
import PeriodReportTab from "./PeriodReportTab";

const ReportsPage = () => {
  const [billingDate, setBillingDate] = useState(getCurrentReferenceDate);
  const billingMonth = getReferenceMonthQuery(billingDate);

  return (
    <Panel
      title="Relatórios"
      subtitle="Acompanhe o resultado do período atual e consulte suas faturas mensais."
      surface={false}
      wrapperClassName="max-w-none p-0"
      className="flex flex-col gap-8"
    >
      <PageHeader
        title="Relatórios"
        subtitle="Acompanhe o resultado do período atual e consulte suas faturas mensais."
      />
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
