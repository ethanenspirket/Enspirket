// Client-only CSRF helper with per-page-load caching across components
let csrfCache: string | null = null;
let csrfPromise: Promise<string> | null = null;

export function getClientCsrfToken(): Promise<string> {
  if (csrfCache) return Promise.resolve(csrfCache);
  if (csrfPromise) return csrfPromise;
  csrfPromise = fetch("/api/csrf", { credentials: "same-origin" })
    .then((r) => r.json())
    .then((j) => {
      csrfCache = String(j.token || "");
      return csrfCache;
    })
    .finally(() => {
      csrfPromise = null;
    });
  return csrfPromise;
}


