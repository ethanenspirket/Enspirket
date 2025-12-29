export const CSRF_COOKIE = "csrf_token";
import { cookies } from "next/headers";

function parseCookieHeader(header: string | null): Record<string, string> {
  const result: Record<string, string> = {};
  if (!header) return result;
  const parts = header.split(";");
  for (const p of parts) {
    const [k, ...rest] = p.trim().split("=");
    if (!k) continue;
    result[k] = rest.join("=");
  }
  return result;
}

export function getCsrfTokenFromCookieHeader(cookieHeader: string | null): string | null {
  const cookies = parseCookieHeader(cookieHeader);
  return cookies[CSRF_COOKIE] ?? null;
}

export function verifyCsrfToken(token: string | null | undefined, cookieHeader: string | null = null): boolean {
  const cookie = getCsrfTokenFromCookieHeader(cookieHeader);
  return Boolean(token && cookie && token === cookie);
}

export function generateCsrfToken(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export async function ensureCsrfCookie(): Promise<string> {
  const jar = await cookies();
  const existing = jar.get(CSRF_COOKIE)?.value || null;
  if (existing) return existing;
  const token = generateCsrfToken();
  jar.set(CSRF_COOKIE, token, { httpOnly: true, sameSite: "lax", path: "/" });
  return token;
}


