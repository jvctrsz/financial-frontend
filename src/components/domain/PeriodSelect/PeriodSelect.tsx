import { Select } from "@/components/ui";
import { useSalaries } from "@/hooks/useSalaries";
import { formatDateAsDayMonthYear } from "@/utils/date";

interface PeriodSelectProps {
  value?: string;
  onChange: (periodId: string) => void;
}

const PeriodSelect = ({ value, onChange }: PeriodSelectProps) => {
  const { data: salaries = [] } = useSalaries();
  const options = salaries
    .flatMap((salary) => salary.periods)
    .sort((first, second) => second.startedAt.localeCompare(first.startedAt))
    .map((period) => ({
      value: period.id,
      label: `${formatDateAsDayMonthYear(period.startedAt)} — ${
        period.endedAt ? formatDateAsDayMonthYear(period.endedAt) : "atual"
      }`,
    }));

  if (options.length < 2) return null;

  return (
    <Select
      name="period"
      label="Período"
      value={value ?? ""}
      onChange={onChange}
      options={options}
      className="min-w-56"
    />
  );
};

export default PeriodSelect;
