import { type HTMLAttributes } from "react";
import { COLOR_TYPE_STYLES } from "@/components/ui/theme/colorStyles";
import { cn } from "@/utils/cn";
import { Theme, type ThemeColors } from "@/utils/theme";

type BadgeSize = "sm" | "lg";

const BADGE_SIZE_STYLES: Record<BadgeSize, string> = {
  sm: "text-xs",
  lg: "text-sm",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  color?: ThemeColors;
  size?: BadgeSize;
}

export const Badge = ({
  color = Theme.config.color,
  size = "sm",
  className,
  children,
  ...spanProps
}: BadgeProps) => {
  return (
    <span
      className={cn(
        "inline-flex w-fit rounded-full px-3 py-1 font-semibold",
        COLOR_TYPE_STYLES.primary[color],
        BADGE_SIZE_STYLES[size],
        className,
      )}
      {...spanProps}
    >
      {children}
    </span>
  );
};
