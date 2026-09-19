export type LoadingVariant = "summary" | "list" | "card";

export interface LoadingProps {
  message?: string;
  variant?: LoadingVariant;
}

export const Loading = ({
  message = "Carregando...",
  variant = "list",
}: LoadingProps) => (
  <div
    role="status"
    aria-live="polite"
    className="flex flex-col gap-4 rounded-xl border border-border bg-surface-muted p-4 text-sm text-text-secondary"
  >
    <span className="sr-only">{message}</span>
    {variant === "summary" && (
      <>
        <span className="h-3 w-1/3 rounded-full bg-border" aria-hidden="true" />
        <span
          className="h-12 w-2/3 rounded-full bg-border"
          aria-hidden="true"
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <span className="h-4 rounded-full bg-border" aria-hidden="true" />
          <span className="h-4 rounded-full bg-border" aria-hidden="true" />
        </div>
      </>
    )}
    {variant === "card" && (
      <>
        <span className="h-32 rounded-2xl bg-border" aria-hidden="true" />
        <span className="h-4 w-1/2 rounded-full bg-border" aria-hidden="true" />
        <span className="h-3 w-1/3 rounded-full bg-border" aria-hidden="true" />
      </>
    )}
    {variant === "list" && (
      <div className="flex flex-col gap-4" aria-hidden="true">
        {["w-3/4", "w-2/3", "w-1/2"].map((width) => (
          <div key={width} className="flex items-center justify-between gap-4">
            <span className={`h-4 ${width} rounded-full bg-border`} />
            <span className="h-4 w-20 rounded-full bg-border" />
          </div>
        ))}
      </div>
    )}
  </div>
);
