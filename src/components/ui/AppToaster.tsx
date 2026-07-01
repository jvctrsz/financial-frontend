import {
  Toaster,
  resolveValue,
  type Toast as HotToast,
  type ToastType,
} from "react-hot-toast";
import { Toast } from "./Toast";

type ToastVariant = "success" | "danger" | "warning" | "info";

interface AppToasterVariantConfig {
  variant: ToastVariant;
  fallbackTitle: string;
}

const TOAST_TYPE_CONFIG: Record<ToastType, AppToasterVariantConfig> = {
  success: {
    variant: "success",
    fallbackTitle: "Sucesso",
  },
  error: {
    variant: "danger",
    fallbackTitle: "Erro",
  },
  loading: {
    variant: "info",
    fallbackTitle: "Carregando",
  },
  blank: {
    variant: "info",
    fallbackTitle: "Notificacao",
  },
  custom: {
    variant: "info",
    fallbackTitle: "Notificacao",
  },
};

const getToastDescription = (hotToastItem: HotToast) => {
  const message = resolveValue(hotToastItem.message, hotToastItem);
  if (typeof message === "string") return message;
  return TOAST_TYPE_CONFIG[hotToastItem.type].fallbackTitle;
};

export const AppToaster = () => {
  return (
    <Toaster
      position="top-right"
      gutter={12}
      toastOptions={{
        duration: 4000,
        success: {
          duration: 2500,
        },
      }}
    >
      {(hotToastItem) => (
        <Toast
          variant={TOAST_TYPE_CONFIG[hotToastItem.type].variant}
          description={getToastDescription(hotToastItem)}
        />
      )}
    </Toaster>
  );
};
