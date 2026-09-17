import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import { type InputHTMLAttributes, useState } from "react";
import { cn } from "../../utils/cn";
import { Label } from "./Label";

export interface PasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  name: string;
  label?: string;
  error?: string;
}

export const PasswordInput = ({
  name,
  label,
  value,
  onChange,
  placeholder,
  disabled,
  error,
  className,
  ...inputProps
}: PasswordInputProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <div className={cn("flex flex-col", className)}>
      {label && <Label htmlFor={name}>{label}</Label>}
      <div
        className={cn(
          "flex min-h-12 w-full items-center rounded-xl border border-control-border bg-surface transition-colors focus-within:border-primary focus-within:shadow-focus-primary",
          disabled && "bg-primary-soft text-text-secondary",
          error &&
            "border-danger focus-within:border-danger focus-within:shadow-focus-danger",
        )}
      >
        <input
          id={name}
          name={name}
          type={isPasswordVisible ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
          {...inputProps}
          className="w-full bg-transparent px-3 py-2 text-base text-app-text outline-none placeholder:text-placeholder disabled:cursor-not-allowed disabled:text-text-secondary"
        />
        <button
          type="button"
          onClick={() =>
            setIsPasswordVisible((currentVisibility) => !currentVisibility)
          }
          disabled={disabled}
          aria-label={isPasswordVisible ? "Ocultar senha" : "Mostrar senha"}
          aria-pressed={isPasswordVisible}
          className="flex size-11 shrink-0 items-center justify-center rounded-r-xl rounded-l-lg text-text-secondary transition-colors hover:bg-primary-soft hover:text-primary disabled:cursor-not-allowed disabled:text-placeholder"
        >
          {isPasswordVisible ? (
            <EyeSlashIcon className="size-5" aria-hidden="true" />
          ) : (
            <EyeIcon className="size-5" aria-hidden="true" />
          )}
        </button>
      </div>
      {error && (
        <span id={`${name}-error`} className="text-xs font-medium text-danger">
          {label ? `${label} ${error}` : error}
        </span>
      )}
    </div>
  );
};
