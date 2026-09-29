import { type InputHTMLAttributes } from "react";
import { cn } from "../../utils/cn";
import { Label } from "./Label";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label?: string;
  error?: string;
}

export const Input = ({
  name,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  disabled,
  error,
  className,
  ...inputProps
}: InputProps) => {
  return (
    <div className={cn("flex flex-col", className)}>
      {label && <Label htmlFor={name}>{label}</Label>}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        {...inputProps}
        className={cn(
          "box-border min-h-12 min-w-0 w-full max-w-full rounded-xl border border-control-border bg-surface px-3 py-2 text-base text-app-text outline-none transition-colors placeholder:text-placeholder focus:border-primary focus:shadow-focus-primary disabled:cursor-not-allowed disabled:bg-primary-soft disabled:text-text-secondary",
          error &&
            "border-danger focus:border-danger focus:shadow-focus-danger",
        )}
      />
      {error && (
        <span id={`${name}-error`} className="text-xs font-medium text-danger">
          {label ? `${label} ${error}` : error}
        </span>
      )}
    </div>
  );
};
