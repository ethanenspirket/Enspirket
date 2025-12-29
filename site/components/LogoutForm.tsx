"use client";

import { useEffect, useState } from "react";
import { getClientCsrfToken } from "@/lib/client-csrf";

export default function LogoutForm() {
  const [csrf, setCsrf] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getClientCsrfToken().then(setCsrf).catch(() => {});
  }, []);

  const onLogout = async () => {
    if (!csrf || isLoading) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ csrf }),
      });
      if (res.redirected) {
        window.location.href = res.url;
        return;
      }
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Logout failed");
      }
      // If server returned JSON success without redirect
      window.location.href = "/admin/login";
    } catch (e: any) {
      setError(e?.message || "Logout failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <button
        className="rounded border px-3 py-1 text-sm"
        type="button"
        disabled={!csrf || isLoading}
        onClick={onLogout}
      >
        {isLoading ? "Logging out..." : "Logout"}
      </button>
      {error ? (
        <div className="mt-2 text-xs text-red-600">{error}</div>
      ) : null}
    </div>
  );
}


