import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import { type ChangeEvent, useState } from "react";
import { cn } from "../../utils/cn";
import { Label } from "./Label";

export interface PasswordInputProps {
  name: string;
  label?: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  className?: string;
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
}: PasswordInputProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((currentVisibility) => !currentVisibility);
  };

  return (
    <div className={cn("flex flex-col", className)}>
      {label && <Label htmlFor={name}>{label}</Label>}
      <div
        className={cn(
          "flex w-full items-center rounded-xl border border-app-border bg-surface transition-colors focus-within:border-primary focus-within:shadow-focus-primary",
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
          className="w-full bg-transparent p-2 text-sm text-app-text outline-none placeholder:text-placeholder disabled:cursor-not-allowed disabled:text-text-secondary"
        />
        <button
          type="button"
          onClick={togglePasswordVisibility}
          disabled={disabled}
          aria-label={
            isPasswordVisible ? "Ocultar senha" : "Mostrar senha"
          }
          aria-pressed={isPasswordVisible}
          className="flex size-9 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-primary-soft hover:text-primary disabled:cursor-not-allowed disabled:text-placeholder"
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
