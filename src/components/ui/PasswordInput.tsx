import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import { type ChangeEvent, useState } from "react";
import { cn } from "../../utils/cn";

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
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label className="text-sm font-semibold text-app-text" htmlFor={name}>
          {label}
        </label>
      )}
      <div className="relative">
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
          className={cn(
            "w-full rounded-xl border border-app-border bg-surface px-4 py-3 pr-12 text-sm text-app-text outline-none transition-colors placeholder:text-placeholder focus:border-primary focus:shadow-focus-primary disabled:cursor-not-allowed disabled:bg-primary-soft disabled:text-text-secondary",
            error && "border-danger focus:border-danger focus:shadow-focus-danger",
          )}
        />
        <button
          type="button"
          onClick={togglePasswordVisibility}
          disabled={disabled}
          aria-label={
            isPasswordVisible ? "Ocultar senha" : "Mostrar senha"
          }
          aria-pressed={isPasswordVisible}
          className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-primary-soft hover:text-primary disabled:cursor-not-allowed disabled:text-placeholder"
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
          {error}
        </span>
      )}
    </div>
  );
};
