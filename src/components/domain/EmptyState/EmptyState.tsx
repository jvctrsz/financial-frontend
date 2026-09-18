import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

interface EmptyStateProps {
  title: string;
  message?: string;
  action?: ReactNode;
  className?: string;
}

const EmptyState = ({ title, message, action, className }: EmptyStateProps) => {
  return (
    <section
      className={cn(
        "rounded-2xl border border-dashed border-control-border bg-surface-muted p-8 text-center",
        className,
      )}
    >
      <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
      <div className="flex flex-col items-center gap-2">
        {message && (
          <p className="max-w-md text-sm text-text-secondary">{message}</p>
        )}
        {action && <div className="flex justify-center">{action}</div>}
      </div>
    </section>
  );
};

export default EmptyState;
