import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export default function Input({
  label,
  error,
  id,
  name,
  className = "",
  ...inputProps
}: InputProps) {
  const inputId = id ?? name;

  return (
    <label htmlFor={inputId} className="flex flex-col gap-2">
      <span className="text-base text-foreground">{label}</span>

      <input
        id={inputId}
        name={name}
        className={`h-12 rounded-lg border bg-(--white) px-4 text-sm text-foreground outline-none transition placeholder:text-(--text-secondary) focus:ring-2 ${
          error
            ? "border-(--error) ffocus:border-(--error) focus:ring-(--error-background)"
            : "border-(--border) focus:border-(--green-200) focus:ring-(--green-50)"
        } ${className}`}
        {...inputProps}
      />

      {error && (
        <span className="text-sm text-(--error)">
          {error}
        </span>
      )}
    </label>
  );
}