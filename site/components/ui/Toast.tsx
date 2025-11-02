"use client";

import * as React from "react";

type ToastType = "success" | "error" | "info";

export function Toast({ message, type = "info", onClose }: { message: string; type?: ToastType; onClose: () => void }) {
  const color = type === "success" ? "bg-green-600" : type === "error" ? "bg-red-600" : "bg-blue-600";
  return (
    <div className={`pointer-events-auto mb-2 w-80 rounded-md px-4 py-3 text-white shadow ${color} animate-slide-in`}>
      <div className="flex items-start justify-between gap-3">
        <div className="text-sm">{message}</div>
        <button onClick={onClose} aria-label="Close" className="text-white/90 hover:text-white">✕</button>
      </div>
    </div>
  );
}

export function ToastContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[1000] flex flex-col items-end">{children}</div>
  );
}


