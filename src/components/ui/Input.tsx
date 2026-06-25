import { type ChangeEvent } from "react";
import { cn } from "../../utils/cn";

export interface InputProps {
  name: string;
  label?: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  className?: string;
}

export const Input = ({
  name,
  label,
  value,
  onChange,
  placeholder,
  disabled,
  error,
  className,
}: InputProps) => {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label className="text-sm font-semibold text-app-text" htmlFor={name}>
          {label}
        </label>
      )}
      <input
        id={name}
        name={name}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={cn(
          "w-full rounded-xl border border-app-border bg-surface px-4 py-3 text-sm text-app-text outline-none transition-colors placeholder:text-placeholder focus:border-primary focus:shadow-focus-primary disabled:cursor-not-allowed disabled:bg-primary-soft disabled:text-text-secondary",
          error &&
            "border-danger focus:border-danger focus:shadow-focus-danger",
        )}
      />
      {error && (
        <span id={`${name}-error`} className="text-xs font-medium text-danger">
          {error}
        </span>
      )}
    </div>
  );
};
