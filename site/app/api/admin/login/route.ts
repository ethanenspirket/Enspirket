import { NextResponse } from "next/server";
import { createSession, validateAdminKey } from "@/lib/auth";
import { sanitizeString } from "@/lib/utils/sanitize";
import { verifyCsrfToken } from "@/lib/csrf";
import { checkRate } from "@/lib/middleware/rateLimit";

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0] || "unknown";
  if (!checkRate(ip, 50)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  try {
    const { name: rawName, key: rawKey, csrf } = (await req.json()) as { name?: string; key?: string; csrf?: string };
    if (!verifyCsrfToken(csrf, req.headers.get("cookie"))) {
      return NextResponse.json({ error: "Invalid CSRF token" }, { status: 403 });
    }
    const name = rawName ? sanitizeString(rawName) : "";
    const key = rawKey ? sanitizeString(rawKey) : "";
    if (!name || !key) {
      return NextResponse.json({ error: "Missing credentials" }, { status: 400 });
    }
    if (!validateAdminKey(name, key)) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }
    await createSession(name);
    return NextResponse.json({ success: true, redirect: "/admin" }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}


