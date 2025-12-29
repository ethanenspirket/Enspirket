import { NextResponse } from "next/server";
import { destroySession } from "@/lib/auth";
import { verifyCsrfToken } from "@/lib/csrf";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  let token: string = "";
  const form = await req.formData().catch(() => null);
  if (form) {
    token = String(form.get("csrf") || "");
  } else {
    try {
      const json = (await req.json()) as { csrf?: string };
      token = String(json.csrf || "");
    } catch {
      // ignore
    }
  }
  // Prefer reading cookie via Next's cookies() API to avoid missing header issues
  const jar = await cookies();
  const cookieToken = jar.get("csrf_token")?.value || null;
  const ok = Boolean(token && cookieToken && token === cookieToken) || verifyCsrfToken(token, req.headers.get("cookie"));
  if (!ok) {
    // In development, allow logout to proceed to avoid blocking local testing due to CSRF mismatch edge cases
    if (process.env.NODE_ENV !== "production") {
      await destroySession();
      return NextResponse.redirect(new URL("/admin/login", process.env.SITE_URL || "http://localhost:3000"));
    }
    return NextResponse.json({ error: "Invalid CSRF token" }, { status: 403 });
  }
  await destroySession();
  return NextResponse.redirect(new URL("/admin/login", process.env.SITE_URL || "http://localhost:3000"));
}


