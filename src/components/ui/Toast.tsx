import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XCircleIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import type { ElementType } from "react";
import { cn } from "@/utils/cn";

export type ToastVariant = "success" | "danger" | "warning" | "info";

export interface ToastProps {
  variant: ToastVariant;
  description: string;
  className?: string;
  title?: string;
}

interface ToastVariantConfig {
  icon: ElementType;
  iconClassName: string;
  role: "status" | "alert";
  ariaLive: "polite" | "assertive";
  title: string;
}

const TOAST_VARIANT_CONFIG: Record<ToastVariant, ToastVariantConfig> = {
  success: {
    icon: CheckCircleIcon,
    iconClassName: "bg-success-soft text-success",
    role: "status",
    ariaLive: "polite",
    title: "Sucesso!",
  },
  danger: {
    icon: XCircleIcon,
    iconClassName: "bg-danger-soft text-danger",
    role: "alert",
    ariaLive: "assertive",
    title: "Ops, erro!",
  },
  warning: {
    icon: ExclamationTriangleIcon,
    iconClassName: "bg-warning-soft text-warning",
    role: "status",
    ariaLive: "polite",
    title: "Ops, erro!",
  },
  info: {
    icon: InformationCircleIcon,
    iconClassName: "bg-primary-soft text-primary",
    role: "status",
    ariaLive: "polite",
    title: "Ops!",
  },
};

export const Toast = ({
  variant,
  description,
  className,
  title,
}: ToastProps) => {
  const config = TOAST_VARIANT_CONFIG[variant];
  const Icon = config.icon;

  return (
    <div
      role={config.role}
      aria-live={config.ariaLive}
      className={cn(
        "flex w-full max-w-sm items-center gap-3 rounded-xl border border-app-border bg-surface p-4 text-app-text shadow-card",
        className,
      )}
    >
      <div
        className={cn(
          "flex size-9 items-center justify-center rounded-lg",
          config.iconClassName,
        )}
      >
        <Icon className="size-5" aria-hidden />
      </div>

      <div className="flex flex-1 flex-col">
        <strong className="text-sm font-semibold">
          {title ?? config.title}
        </strong>
        <p className="text-sm text-app-text-secondary">{description}</p>
      </div>
    </div>
  );
};
