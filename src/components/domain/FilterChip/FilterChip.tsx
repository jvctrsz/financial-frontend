import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface FilterChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

const FilterChip = ({
  selected = false,
  className,
  children,
  ...props
}: FilterChipProps) => {
  return (
    <button
      type="button"
      aria-pressed={selected}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-full border px-4 text-sm font-semibold transition-colors",
        selected
          ? "border-ink bg-ink text-white"
          : "border-control-border bg-transparent text-text-secondary hover:border-ink hover:text-ink",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default FilterChip;
