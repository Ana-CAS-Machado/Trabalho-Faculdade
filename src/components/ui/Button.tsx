import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  type = "button",
  variant = "primary",
  className = "",
  ...buttonProps
}: ButtonProps) {
  const variants = {
    primary:
      "bg-[var(--green-300)] text-[var(--white)] hover:bg-[var(--green-100)] shadow-[0_12px_28px_rgba(33,74,34,0.22)]",
    secondary:
      "border border-[var(--green-300)] bg-[var(--white)] text-[var(--green-300)] hover:bg-[var(--green-10)]/40",
  };

  return (
    <button
      type={type}
      className={`flex h-14 w-full items-center justify-center gap-2 rounded-full px-8 text-lg font-semibold transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...buttonProps}
    >
      {children}
    </button>
  );
}