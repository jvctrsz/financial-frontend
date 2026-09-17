export interface ErrorStateProps {
  message?: string;
}

export const ErrorState = ({
  message = "Houve um erro ao exibir o conteúdo.",
}: ErrorStateProps) => {
  return (
    <div role="alert" className="rounded-xl border border-danger-soft bg-danger-soft p-4 text-sm text-danger">
      {message}
    </div>
  );
};
