import { formatDateAsDayMonthYear } from "@/utils/date";
import { cn } from "@/utils/cn";

interface PeriodLabelProps {
  start: string | Date;
  end?: string | Date | null;
  className?: string;
}

const PeriodLabel = ({ start, end, className }: PeriodLabelProps) => {
  const startLabel = formatDateAsDayMonthYear(start);
  const endLabel = end ? formatDateAsDayMonthYear(end) : "em aberto";

  return (
    <p className={cn("text-sm text-text-secondary", className)}>
      Período: {startLabel} — {endLabel}
    </p>
  );
};

export default PeriodLabel;
