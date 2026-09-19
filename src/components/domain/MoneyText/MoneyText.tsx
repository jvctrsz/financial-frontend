import { cn } from "@/utils/cn";
import { formatCurrency } from "@/utils/currency";

export type MoneyTextTone = "default" | "income" | "expense";
export type MoneyTextSign = "plus" | "minus" | "none";

interface MoneyTextProps {
  value: number | string;
  tone?: MoneyTextTone;
  sign?: MoneyTextSign;
  className?: string;
  "aria-label"?: string;
}

const TONE_STYLES: Record<MoneyTextTone, string> = {
  default: "text-ink",
  income: "text-income",
  expense: "text-expense",
};

const MoneyText = ({
  value,
  tone = "default",
  sign = "none",
  className,
  "aria-label": ariaLabel,
}: MoneyTextProps) => {
  const prefix = sign === "plus" ? "+ " : sign === "minus" ? "− " : "";

  return (
    <span
      aria-label={ariaLabel}
      className={cn("money tabular-nums", TONE_STYLES[tone], className)}
    >
      {prefix}
      {formatCurrency(value)}
    </span>
  );
};

export default MoneyText;
