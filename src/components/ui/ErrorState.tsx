export interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export const ErrorState = ({
  message = "Houve um erro ao exibir o conteúdo.",
  onRetry,
}: ErrorStateProps) => {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-danger-soft bg-danger-soft p-4 text-sm text-danger"
    >
      <span>{message}</span>
      {onRetry && (
        <button
          type="button"
          className="min-h-11 rounded-full px-4 font-semibold text-danger transition-colors hover:bg-danger/10"
          onClick={onRetry}
        >
          Tentar novamente
        </button>
      )}
    </div>
  );
};
