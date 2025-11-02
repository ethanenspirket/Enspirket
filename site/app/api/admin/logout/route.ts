import { NextResponse } from "next/server";
import { destroySession } from "@/lib/auth";
import { verifyCsrfToken } from "@/lib/csrf";

export async function POST(req: Request) {
  const form = await req.formData().catch(() => null);
  const token = form ? String(form.get("csrf") || "") : "";
  const ok = verifyCsrfToken(token);
  if (!ok) return NextResponse.json({ error: "Invalid CSRF token" }, { status: 403 });
  await destroySession();
  return NextResponse.redirect(new URL("/admin/login", process.env.SITE_URL || "http://localhost:3000"));
}


