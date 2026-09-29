import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface PageHeaderProps {
  title: string;
  subtitle?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

const PageHeader = ({
  title,
  subtitle,
  actions,
  className,
}: PageHeaderProps) => {
  return (
    <header
      className={cn(
        "flex flex-wrap items-end justify-between gap-4",
        className,
      )}
    >
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <div className="text-sm text-text-secondary">{subtitle}</div>
        )}
      </div>
      {actions && (
        <div className="flex max-w-full min-w-0 shrink items-center gap-2">
          {actions}
        </div>
      )}
    </header>
  );
};

export default PageHeader;
