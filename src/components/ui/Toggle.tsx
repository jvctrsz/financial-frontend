import { Switch } from "@headlessui/react";
import { cn } from "@/utils/cn";

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

export const Toggle = ({ checked, onChange, label }: ToggleProps) => (
  <Switch
    checked={checked}
    onChange={onChange}
    className={cn(
      "relative inline-flex h-6 w-11 shrink-0 rounded-full transition-colors",
      checked ? "bg-primary" : "bg-app-border",
    )}
  >
    <span className="sr-only">{label}</span>
    <span
      className={cn(
        "inline-block size-5 translate-y-0.5 rounded-full bg-surface transition-transform",
        checked ? "translate-x-5" : "translate-x-0.5",
      )}
    />
  </Switch>
);
