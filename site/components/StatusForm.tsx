"use client";

import { useEffect, useState } from "react";
import { getClientCsrfToken } from "@/lib/client-csrf";

export default function StatusForm({ orderId, nextStatus, label }: { orderId: string; nextStatus: string; label: string }) {
  const [csrf, setCsrf] = useState("");

  useEffect(() => {
    getClientCsrfToken().then(setCsrf).catch(() => {});
  }, []);

  return (
    <form action="/api/admin/status" method="post">
      <input type="hidden" name="orderId" value={orderId} />
      <input type="hidden" name="newStatus" value={nextStatus} />
      <input type="hidden" name="csrf" value={csrf} />
      <button className="rounded border px-2 py-1 text-sm" type="submit" disabled={!csrf}>
        {label}
      </button>
    </form>
  );
}


