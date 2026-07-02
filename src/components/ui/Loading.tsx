export interface LoadingProps {
  message?: string;
}

export const Loading = ({ message = "Carregando..." }: LoadingProps) => {
  return (
    <div className="rounded-2xl border border-app-border bg-surface p-6 text-sm text-app-text-secondary shadow-card">
      {message}
    </div>
  );
};
