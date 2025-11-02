"use client";

import { useEffect, useState } from "react";

export default function LogoutForm() {
  const [csrf, setCsrf] = useState("");

  useEffect(() => {
    fetch("/api/csrf")
      .then((r) => r.json())
      .then((j) => setCsrf(String(j.token || "")))
      .catch(() => {});
  }, []);

  return (
    <form action="/api/admin/logout" method="post">
      <input type="hidden" name="csrf" value={csrf} />
      <button className="rounded border px-3 py-1 text-sm" type="submit" disabled={!csrf}>
        Logout
      </button>
    </form>
  );
}


