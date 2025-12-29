import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sanitizeId } from "@/lib/utils/sanitize";
import { checkRate } from "@/lib/middleware/rateLimit";
import { verifyCsrfToken } from "@/lib/csrf";
import { cookies } from "next/headers";

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0] || "unknown";
    if (!checkRate(ip, 50)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // CSRF via header or query only
    let csrf: string | undefined = req.headers.get("x-csrf-token") || undefined;
    if (!csrf) {
      try {
        const url = new URL(req.url);
        csrf = url.searchParams.get("csrf") || undefined;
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

    let rawId = params?.id ?? null;
    if (!rawId) {
      try {
        const url = new URL(req.url);
        const m = url.pathname.match(/\/api\/admin\/categories\/([^/]+)$/);
        if (m && m[1]) rawId = decodeURIComponent(m[1]);
      } catch {
        // ignore
      }
    }
    const id = sanitizeId(rawId);
    if (!id) {
      return NextResponse.json({ error: "Invalid id", detail: `raw=${String(rawId)}` }, { status: 400 });
    }

    const existing = await prisma.menuCategory.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    // Prevent deletion if items still use this category
    const inUse = await prisma.menuItem.count({ where: { category: existing.name } });
    if (inUse > 0) {
      return NextResponse.json({ error: "Category in use by menu items" }, { status: 409 });
    }

    await prisma.menuCategory.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ error: "Internal error", detail: msg }, { status: 500 });
  }
}


