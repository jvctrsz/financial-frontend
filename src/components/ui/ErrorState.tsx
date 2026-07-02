export interface ErrorStateProps {
  message?: string;
}

export const ErrorState = ({
  message = "Houve um erro ao exibir o conteúdo.",
}: ErrorStateProps) => {
  return (
    <div className="rounded-2xl border border-danger-soft bg-surface p-6 text-sm text-danger shadow-card">
      {message}
    </div>
  );
};
