import * as React from "react";

type Size = "sm" | "md" | "lg";

export function Loading({ size = "md", label }: { size?: Size; label?: string }) {
  const dims = size === "sm" ? "h-5 w-5" : size === "lg" ? "h-10 w-10" : "h-7 w-7";
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center">
      <div className={`rounded-full border-2 border-[rgb(var(--color-accent))] border-t-transparent animate-spin ${dims}`} />
      {label ? <p className="mt-2 text-sm text-zinc-600">{label}</p> : null}
    </div>
  );
}

export default Loading;


