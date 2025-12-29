"use client";

import * as React from "react";

type ButtonVariant = "primary" | "secondary" | "danger";
type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  className?: string;
};

function getVariantClasses(variant: ButtonVariant, disabled: boolean): string {
  if (disabled) {
    return "bg-gray-300 text-gray-600 border-gray-300 cursor-not-allowed";
  }
  switch (variant) {
    case "primary":
      return "bg-[rgb(var(--color-primary))] text-white hover:opacity-90 border-[rgb(var(--color-primary))]";
    case "secondary":
      return "bg-white text-[rgb(var(--color-primary))] border-[rgb(var(--color-primary))]/30 hover:bg-gray-50";
    case "danger":
      return "bg-[rgb(var(--color-accent))] text-white hover:opacity-90 border-[rgb(var(--color-accent))]";
  }
}

function getSizeClasses(size: ButtonSize): string {
  switch (size) {
    case "sm":
      return "px-3 py-1.5 text-sm";
    case "md":
      return "px-4 py-2 text-sm";
    case "lg":
      return "px-5 py-2.5 text-base";
  }
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  onClick,
  type = "button",
  className = "",
}: ButtonProps) {
  const base = "inline-flex items-center justify-center rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[rgb(var(--color-primary))] disabled:opacity-70";
  const computed = `${base} ${getVariantClasses(variant, disabled)} ${getSizeClasses(size)} ${className}`;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={computed}>
      {children}
    </button>
  );
}

export default Button;


