"use client";

import { useEffect, useState } from "react";

export default function StatusForm({ orderId, nextStatus, label }: { orderId: string; nextStatus: string; label: string }) {
  const [csrf, setCsrf] = useState("");

  useEffect(() => {
    fetch("/api/csrf")
      .then((r) => r.json())
      .then((j) => setCsrf(String(j.token || "")))
      .catch(() => {});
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


