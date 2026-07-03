import { Theme, type ThemeColors } from "@/utils/theme";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { COLOR_TYPE_STYLES, type ColorType } from "./theme/colorStyles";
import { cn } from "@/utils/cn";
import {
  PencilSquareIcon,
  PlusCircleIcon,
  StarIcon,
  TrashIcon,
} from "@heroicons/react/24/solid";

type IconsNames = "edit" | "remove" | "favorite" | "add";

export interface IconButtonsProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  name: IconsNames;
  onClick?: () => void;
  colorType?: ColorType;
}

const ICON_STYLES: Record<IconsNames, { icon: ReactNode; color: ThemeColors }> =
  {
    add: {
      icon: <PlusCircleIcon className="size-4" />,
      color: "violet",
    },
    edit: {
      icon: <PencilSquareIcon className="size-4" />,
      color: "gray",
    },
    favorite: {
      icon: <StarIcon className="size-4" />,
      color: "green",
    },
    remove: {
      icon: <TrashIcon className="size-4" />,
      color: "red",
    },
  };

export const IconButtons = ({
  onClick,
  colorType = "secondary",
  disabled = false,
  className,
  name = "add",
}: IconButtonsProps) => {
  const { color, icon } = ICON_STYLES[name];
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex size-9 items-center justify-center rounded-xl shadow-card transition-colors  disabled:cursor-not-allowed disabled:opacity-60",
        COLOR_TYPE_STYLES[colorType][color],
        className,
      )}
    >
      {icon}
    </button>
  );
};
