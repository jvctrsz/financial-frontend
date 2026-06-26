import { cn } from "@/utils/cn";
import type { ReactNode } from "react";

export interface PanelProps {
  children?: ReactNode;
  title?: ReactNode;
  subtitle?: string;
  wrapperClassName?: string;
  className?: string;
}

export const Panel = ({
  children,
  subtitle,
  title,
  className,
  wrapperClassName,
}: PanelProps) => {
  return (
    <div
      className={cn(
        "flex w-full max-w-sm flex-col gap-4 p-4 rounded-2xl border border-app-border",
        wrapperClassName,
      )}
    >
      <div className="flex flex-col">
        <div className="flex items-center gap-3 text-2xl font-extrabold text-app-text">
          {title}
        </div>
        {subtitle && <p className="text-sm text-text-secondary">{subtitle}</p>}
      </div>
      <div className={className}>{children && children}</div>
    </div>
  );
};
