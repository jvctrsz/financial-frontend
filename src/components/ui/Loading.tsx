export interface LoadingProps {
  message?: string;
}

export const Loading = ({ message = "Carregando..." }: LoadingProps) => {
  return (
    <div className="rounded-xl border border-app-border bg-surface-muted p-4 text-sm text-app-text-secondary">
      {message}
    </div>
  );
};
