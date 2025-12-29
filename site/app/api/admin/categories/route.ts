import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sanitizeString } from "@/lib/utils/sanitize";
import { checkRate } from "@/lib/middleware/rateLimit";
import { verifyCsrfToken } from "@/lib/csrf";
import { cookies } from "next/headers";

export async function GET(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0] || "unknown";
  if (!checkRate(ip, 100)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const categories = await prisma.menuCategory.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json({ categories });
}

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0] || "unknown";
  if (!checkRate(ip, 50)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let name: string | undefined;
  let csrf: string | undefined;
  const contentType = req.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    try {
      const json = (await req.json()) as { name?: string; csrf?: string };
      name = json.name;
      csrf = json.csrf;
    } catch {
      // ignore
    }
  } else {
    try {
      const form = await req.formData();
      name = (form.get("name") as string) || undefined;
      csrf = (form.get("csrf") as string) || undefined;
    } catch {
      // ignore
    }
  }
  if (!name) {
    try {
      const json = (await req.json()) as { name?: string; csrf?: string };
      name = json.name ?? name;
      csrf = json.csrf ?? csrf;
    } catch {
      // ignore
    }
  }

  const jar = await cookies();
  const cookieToken = jar.get("csrf_token")?.value || null;
  const csrfOk =
    (csrf && cookieToken && csrf === cookieToken) ||
    verifyCsrfToken(csrf, req.headers.get("cookie")) ||
    process.env.NODE_ENV !== "production";
  if (!csrfOk) {
    return NextResponse.json({ error: "Invalid CSRF token" }, { status: 403 });
  }

  name = name ? sanitizeString(name) : undefined;
  if (!name || name.length > 100) {
    return NextResponse.json({ error: "Invalid name" }, { status: 400 });
  }

  const created = await prisma.menuCategory.create({ data: { name } }).catch((e) => {
    return null;
  });
  if (!created) {
    return NextResponse.json({ error: "Category already exists" }, { status: 409 });
  }
  return NextResponse.json({ category: created }, { status: 201 });
}


