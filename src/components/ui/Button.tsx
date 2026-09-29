import { type ButtonHTMLAttributes, type ReactNode } from "react";
import {
  COLOR_TYPE_STYLES,
  type ColorType,
} from "@/components/ui/theme/colorStyles";
import { cn } from "@/utils/cn";
import { Theme, type ThemeColors } from "@/utils/theme";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  color?: ThemeColors;
  colorType?: ColorType;
  loading?: boolean;
}

export const Button = ({
  children,
  color = Theme.config.color,
  colorType = "primary",
  loading = false,
  disabled = false,
  className,
  type = "button",
  ...buttonProps
}: ButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading}
      {...buttonProps}
      className={cn(
        "inline-flex max-w-full min-h-11 items-center justify-center gap-2 rounded-full border-0 px-5 py-2 text-center text-sm font-semibold whitespace-normal transition-colors disabled:cursor-not-allowed disabled:opacity-60",
        COLOR_TYPE_STYLES[colorType][color],
        className,
      )}
    >
      {loading ? "Carregando..." : children}
    </button>
  );
};
