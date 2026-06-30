import { PopoverButton } from "@headlessui/react";
import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/utils/cn";

interface UserMenuItemProps {
  children: string;
  icon: ReactNode;
  onClick?: () => void;
  to?: string;
  variant?: "default" | "danger";
}

const UserMenuItem = ({
  children,
  icon,
  onClick,
  to,
  variant = "default",
}: UserMenuItemProps) => {
  if (to) {
    return (
      <PopoverButton
        as={Link}
        to={to}
        className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-app-text transition-colors hover:bg-app-bg"
      >
        {icon}
        {children}
      </PopoverButton>
    );
  }

  return (
    <PopoverButton
      as="button"
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium transition-colors",
        variant === "default" && "text-app-text hover:bg-app-bg",
        variant === "danger" && "text-danger hover:bg-danger-soft",
      )}
    >
      {icon}
      {children}
    </PopoverButton>
  );
};

export default UserMenuItem;
