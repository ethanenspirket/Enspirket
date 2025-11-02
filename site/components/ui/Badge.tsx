"use client";

import * as React from "react";

type BadgeVariant = "default" | "success" | "warning" | "info";

export type BadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

function getVariantClasses(variant: BadgeVariant): string {
  switch (variant) {
    case "success":
      return "bg-green-100 text-green-800";
    case "warning":
      return "bg-yellow-100 text-yellow-800";
    case "info":
      return "bg-blue-100 text-blue-800";
    case "default":
    default:
      return "bg-gray-100 text-gray-800";
  }
}

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  const base = "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium";
  const computed = `${base} ${getVariantClasses(variant)} ${className}`;
  return <span className={computed}>{children}</span>;
}

export default Badge;


