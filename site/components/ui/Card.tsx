import * as React from "react";

export type CardProps = {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  const base = "bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow";
  const computed = `${base} ${className}`;
  return <div className={computed}>{children}</div>;
}

export default Card;


