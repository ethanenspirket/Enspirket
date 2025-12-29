"use client";

import { useEffect, useState } from "react";
import { getErrorMessage } from "@/lib/utils/validation";

export default function AdminLoginForm() {
  const [name, setName] = useState("");
  const [key, setKey] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [csrf, setCsrf] = useState<string>("");

  useEffect(() => {
    // fetch CSRF token
    fetch("/api/csrf").then((r) => r.json()).then((j) => setCsrf(String(j.token || ""))).catch(() => {});
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      if (!name.trim() || !key.trim()) {
        throw new Error("Name and key are required");
      }
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, key, csrf }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || "Invalid credentials");
      window.location.href = j.redirect || "/admin";
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-sm px-4 py-12">
      <form onSubmit={onSubmit} className="rounded-xl border p-6">
        <h1 className="mb-4 text-2xl font-bold">Admin Login</h1>
        <div className="mb-3">
          <label htmlFor="admin-name" className="mb-1 block text-sm">Name</label>
          <input
            id="admin-name"
            name="name"
            className="w-full rounded border px-3 py-2"
            autoComplete="username"
            suppressHydrationWarning
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="admin-key" className="mb-1 block text-sm">Key</label>
          <input
            type="password"
            id="admin-key"
            name="key"
            className="w-full rounded border px-3 py-2"
            autoComplete="current-password"
            suppressHydrationWarning
            value={key}
            onChange={(e) => setKey(e.target.value)}
            required
          />
        </div>
        {error ? (
          <div className="mb-3 rounded border border-red-200 bg-red-50 p-2 text-sm text-red-700">{error}</div>
        ) : null}
        <button
          type="submit"
          className="w-full rounded-md bg-[rgb(var(--color-primary))] px-4 py-2 text-white disabled:opacity-60"
          disabled={isLoading}
        >
          {isLoading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}


