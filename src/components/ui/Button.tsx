import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/utils/cn";

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  loading?: boolean;
}

export const Button = ({
  children,
  loading = false,
  disabled = false,
  className,
  type = "button",
  ...buttonProps
}: ButtonProps) => {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading}
      {...buttonProps}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl border-0 bg-primary px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-primary-light disabled:cursor-not-allowed disabled:bg-primary-light disabled:text-primary-soft",
        className,
      )}
    >
      {loading ? "Carregando..." : children}
    </button>
  );
};
