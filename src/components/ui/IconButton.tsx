import {
  CheckCircleIcon,
  EyeIcon,
  PencilSquareIcon,
  PlusCircleIcon,
  StarIcon,
  StopCircleIcon,
  TrashIcon,
} from "@heroicons/react/24/solid";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";
import { type ThemeColors } from "@/utils/theme";
import { COLOR_TYPE_STYLES, type ColorType } from "./theme/colorStyles";

type IconsNames =
  | "add"
  | "edit"
  | "favorite"
  | "finish"
  | "pay"
  | "remove"
  | "view";

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  name: IconsNames;
  colorType?: ColorType;
}

const ICON_STYLES: Record<
  IconsNames,
  { icon: ReactNode; color: ThemeColors; label: string }
> = {
  add: {
    icon: <PlusCircleIcon className="size-4" />,
    color: "violet",
    label: "Adicionar",
  },
  edit: {
    icon: <PencilSquareIcon className="size-4" />,
    color: "gray",
    label: "Editar",
  },
  favorite: {
    icon: <StarIcon className="size-4" />,
    color: "green",
    label: "Definir como padrão",
  },
  finish: {
    icon: <StopCircleIcon className="size-4" />,
    color: "amber",
    label: "Finalizar recorrência",
  },
  pay: {
    icon: <CheckCircleIcon className="size-4" />,
    color: "green",
    label: "Marcar como pago",
  },
  remove: {
    icon: <TrashIcon className="size-4" />,
    color: "red",
    label: "Remover",
  },
  view: {
    icon: <EyeIcon className="size-4" />,
    color: "blue",
    label: "Visualizar",
  },
};

export const IconButton = ({
  colorType = "secondary",
  disabled = false,
  className,
  name,
  type = "button",
  "aria-label": ariaLabel,
  title,
  ...buttonProps
}: IconButtonProps) => {
  const { color, icon, label } = ICON_STYLES[name];

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel ?? label}
      title={title ?? label}
      {...buttonProps}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-xl border-0 shadow-card transition-colors disabled:cursor-not-allowed disabled:opacity-60",
        COLOR_TYPE_STYLES[colorType][color],
        className,
      )}
    >
      {icon}
    </button>
  );
};
