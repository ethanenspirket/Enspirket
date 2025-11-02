"use client";

import { useCallback, useMemo, useState } from "react";
import { Toast, ToastContainer } from "@/components/ui/Toast";

export type ToastType = "success" | "error" | "info";
type ToastItem = { id: number; message: string; type: ToastType };

export function useToast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const showToast = useCallback((message: string, type: ToastType = "info") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    // auto-dismiss
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);

  const ToastHost = useMemo(
    () =>
      function Host() {
        return (
          <ToastContainer>
            {toasts.map((t) => (
              <Toast key={t.id} message={t.message} type={t.type} onClose={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))} />
            ))}
          </ToastContainer>
        );
      },
    [toasts]
  );

  return { showToast, ToastHost };
}


