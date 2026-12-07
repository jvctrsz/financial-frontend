import type { ReactNode } from "react";
import { ErrorState } from "./ErrorState";
import { Loading, type LoadingVariant } from "./Loading";

export interface AsyncStateProps {
  children?: ReactNode;
  isLoading?: boolean;
  hasError?: boolean;
  onRetry?: () => void;
  loadingVariant?: LoadingVariant;
  className?: string;
}

// Estado de um bloco de dados; erro em um bloco não esconde o resto da página.
export const AsyncState = ({
  children,
  isLoading,
  hasError,
  onRetry,
  loadingVariant,
  className,
}: AsyncStateProps) => {
  if (hasError) return <ErrorState onRetry={onRetry} />;
  if (isLoading) return <Loading variant={loadingVariant} />;

  return <div className={className}>{children}</div>;
};
