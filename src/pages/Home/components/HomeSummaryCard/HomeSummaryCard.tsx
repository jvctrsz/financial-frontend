import { cn } from "@/utils/cn";
import { Panel } from "@/components/ui";
import { type HomeSummaryCardData } from "../../utils/summaryCards";

interface HomeSummaryCardProps {
  summaryCard: HomeSummaryCardData;
}

const HomeSummaryCard = ({ summaryCard }: HomeSummaryCardProps) => {
  return (
    <Panel
      wrapperClassName="max-w-none shadow-card"
      className="flex flex-col gap-3"
    >
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-lg",
            summaryCard.iconClassName,
          )}
        >
          {summaryCard.icon}
        </span>
        <span className="wrap-break-word text-sm font-semibold text-app-text-secondary">
          {summaryCard.title}
        </span>
      </div>
      <strong
        className={cn(
          "wrap-break-word text-2xl font-bold text-app-text",
          summaryCard.valueClassName,
        )}
      >
        {summaryCard.value}
      </strong>
      <span className="wrap-break-word text-xs font-medium text-app-text-secondary">
        {summaryCard.helper}
      </span>
    </Panel>
  );
};

export default HomeSummaryCard;
