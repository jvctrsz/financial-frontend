import { cn } from "@/utils/cn";
import type { ReactNode } from "react";
import { ErrorState } from "./ErrorState";
import { Loading } from "./Loading";

export interface PanelProps {
  children?: ReactNode;
  title?: ReactNode;
  subtitle?: string;
  actions?: ReactNode;
  footer?: ReactNode;
  isLoading?: boolean;
  hasError?: boolean;
  surface?: boolean;
  wrapperClassName?: string;
  className?: string;
}

export const Panel = ({
  children,
  subtitle,
  title,
  actions,
  footer,
  isLoading,
  hasError,
  className,
  wrapperClassName,
  surface = true,
}: PanelProps) => {
  const hasHeader = title || subtitle || actions;

  return (
    <div
      className={cn(
        "flex w-full max-w-sm flex-col gap-4 p-4",
        surface && "rounded-2xl border border-border bg-surface",
        wrapperClassName,
      )}
    >
      {hasHeader && (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col">
            {title && (
              <div className="flex items-center gap-3 font-display text-2xl font-semibold text-ink">
                {title}
              </div>
            )}
            {subtitle && (
              <p className="text-sm text-text-secondary">{subtitle}</p>
            )}
          </div>
          {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
      )}
      {hasError && <ErrorState />}
      {!hasError && isLoading && <Loading />}
      {!hasError && !isLoading && <div className={className}>{children}</div>}
      {footer}
    </div>
  );
};
