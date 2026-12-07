import type { ReactNode } from "react";
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { cn } from "@/utils/cn";
import { Label } from "./Label";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  name: string;
  label?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  className?: string;
  // Mostrado quando não há opções (ex.: pré-requisito ainda não cadastrado).
  emptyMessage?: ReactNode;
}

export const Select = ({
  name,
  label,
  value,
  onChange,
  options,
  placeholder = "Selecione",
  disabled,
  error,
  className,
  emptyMessage,
}: SelectProps) => {
  const selectedOption = options.find((option) => option.value === value);

  return (
    <div className={cn("flex flex-col", className)}>
      {label && <Label htmlFor={name}>{label}</Label>}
      <Listbox value={value} onChange={onChange} disabled={disabled}>
        <div className="relative">
          <ListboxButton
            id={name}
            className={cn(
              "box-border flex min-h-12 min-w-0 w-full max-w-full items-center justify-between gap-3 rounded-xl border border-control-border bg-surface px-3 py-2 text-left text-base text-app-text outline-none transition-colors focus:border-primary focus:shadow-focus-primary disabled:cursor-not-allowed disabled:bg-primary-soft disabled:text-text-secondary",
              error &&
                "border-danger focus:border-danger focus:shadow-focus-danger",
            )}
          >
            <span
              className={cn("truncate", !selectedOption && "text-placeholder")}
            >
              {selectedOption?.label ?? placeholder}
            </span>
            <ChevronDownIcon className="size-5 text-app-text-secondary" />
          </ListboxButton>
          <ListboxOptions className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-xl border border-border bg-surface p-1 text-sm text-ink shadow-overlay">
            {options.map((option) => (
              <ListboxOption
                key={option.value}
                value={option.value}
                className={({ focus }) =>
                  cn(
                    "flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2",
                    focus && "bg-primary-soft",
                  )
                }
              >
                {({ selected }) => (
                  <>
                    <span>{option.label}</span>
                    {selected && <CheckIcon className="size-4 text-primary" />}
                  </>
                )}
              </ListboxOption>
            ))}
          </ListboxOptions>
        </div>
      </Listbox>
      {emptyMessage && !disabled && options.length === 0 && (
        <span className="mt-1 text-xs text-text-secondary">{emptyMessage}</span>
      )}
      {error && (
        <span id={`${name}-error`} className="text-xs font-medium text-danger">
          {label ? `${label} ${error}` : error}
        </span>
      )}
    </div>
  );
};
