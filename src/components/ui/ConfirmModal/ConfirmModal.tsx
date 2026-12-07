import {
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";
import {
  forwardRef,
  type ReactElement,
  type ReactNode,
  type Ref,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import {
  AutoModal,
  type AutoModalRef,
} from "@/components/ui/AutoModal/AutoModal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Panel } from "@/components/ui/Panel";
import type { ThemeColors } from "@/utils/theme";
import treatGenericError from "@/utils/treatGenericError";
import type { ConfirmModalProps, ConfirmModalRef, ConfirmMode } from "./types";

type ModeStyle = {
  icon: ReactNode;
  confirmColor: ThemeColors;
};

const CONFIRM_MODE_STYLES: Record<ConfirmMode, ModeStyle> = {
  alert: {
    icon: <ExclamationTriangleIcon className="size-5 text-danger" />,
    confirmColor: "red",
  },
  warning: {
    icon: <ExclamationTriangleIcon className="size-5 text-warning" />,
    confirmColor: "amber",
  },
  info: {
    icon: <InformationCircleIcon className="size-5 text-primary" />,
    confirmColor: "violet",
  },
  success: {
    icon: <CheckCircleIcon className="size-5 text-success" />,
    confirmColor: "green",
  },
};

const ConfirmModalInner = <T,>(
  {
    title,
    description,
    mode = "alert",
    showInput = true,
    placeholder,
    getLabel = String,
    cancelLabel = "Cancelar",
    confirmLabel = "Confirmar",
    onConfirm,
    children,
  }: ConfirmModalProps<T>,
  ref: Ref<ConfirmModalRef<T>>,
) => {
  const modalRef = useRef<AutoModalRef>(null);
  const [inputValue, setInputValue] = useState("");
  const [currentValue, setCurrentValue] = useState<T | undefined>();
  const [isLoading, setIsLoading] = useState(false);

  useImperativeHandle(ref, () => ({
    show: (value) => {
      setInputValue("");
      setCurrentValue(value);
      modalRef.current?.show(value);
    },
  }));

  const { icon, confirmColor } = CONFIRM_MODE_STYLES[mode];
  const currentValueLabel =
    currentValue === undefined ? "" : getLabel(currentValue);
  const currentDescription =
    typeof description === "function"
      ? currentValue !== undefined && description(currentValue)
      : description;
  const inputPlaceholder = (
    placeholder ?? "Digite [VALUE] para confirmar"
  ).replaceAll("[VALUE]", currentValueLabel);

  const isConfirmEnabled = !showInput || inputValue === currentValueLabel;

  const handleConfirm = async () => {
    if (currentValue === undefined) return;

    setIsLoading(true);

    try {
      await onConfirm(currentValue);
      modalRef.current?.hide();
    } catch (error) {
      // Mantém o modal aberto para o usuário tentar de novo ou cancelar.
      treatGenericError(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AutoModal ref={modalRef}>
      <Panel
        title={title}
        surface={false}
        wrapperClassName="max-w-sm p-6"
        className="flex flex-col gap-4"
        footer={
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              color="gray"
              colorType="secondary"
              onClick={() => modalRef.current?.hide()}
            >
              {cancelLabel}
            </Button>
            <Button
              type="button"
              color={confirmColor}
              disabled={!isConfirmEnabled || isLoading}
              loading={isLoading}
              onClick={handleConfirm}
            >
              {confirmLabel}
            </Button>
          </div>
        }
      >
        <div className="flex flex-col sm:flex-row items-start gap-3">
          <div className="shrink-0">{icon}</div>
          <p className="text-sm text-text-secondary">{currentDescription}</p>
        </div>
        {children}
        {showInput && (
          <Input
            name="confirmValue"
            placeholder={inputPlaceholder}
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
          />
        )}
      </Panel>
    </AutoModal>
  );
};

export const ConfirmModal = forwardRef(ConfirmModalInner) as <T = string>(
  props: ConfirmModalProps<T> & { ref?: Ref<ConfirmModalRef<T>> },
) => ReactElement;
