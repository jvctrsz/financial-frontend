import type { ReactNode } from "react";

export type ConfirmMode = "alert" | "warning" | "info" | "success";

export interface ConfirmConfig<T = string> {
  value: T;
}

export interface ConfirmModalRef<T = string> {
  show: (value: T) => void;
}

export interface ConfirmModalProps<T = string> {
  title: string;
  description: ReactNode | ((value: T) => ReactNode);
  mode?: ConfirmMode;
  showInput?: boolean;
  placeholder?: string;
  // Texto que o usuário digita para confirmar; padrão: String(value).
  getLabel?: (value: T) => string;
  cancelLabel?: string;
  confirmLabel?: string;
  onConfirm: (value: T) => void | Promise<void>;
  children?: ReactNode;
}
