export type ConfirmMode = "alert" | "warning" | "info" | "success";

export interface ConfirmConfig<T = string> {
  value: T;
}

export interface ConfirmModalRef<T = string> {
  show: (value: T) => void;
}

export interface ConfirmModalProps<T = string> {
  title: string;
  description: string;
  mode?: ConfirmMode;
  showInput?: boolean;
  placeholder?: string;
  cancelLabel?: string;
  confirmLabel?: string;
  onConfirm: (value: T) => void | Promise<void>;
}
