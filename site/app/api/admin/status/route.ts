import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { sanitizeId, sanitizeString } from "@/lib/utils/sanitize";
import { checkRate } from "@/lib/middleware/rateLimit";
import { verifyCsrfToken } from "@/lib/csrf";
import { cookies } from "next/headers";

const VALID_STATUSES = new Set(["PENDING", "PREPARING", "COMPLETED"]);

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0] || "unknown";
  if (!checkRate(ip, 100)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let orderId: string | undefined;
  let newStatus: string | undefined;
  let csrf: string | undefined;

  try {
    // Try form data first (from <form method="post">)
    const form = await req.formData();
    orderId = (form.get("orderId") as string) || undefined;
    newStatus = (form.get("newStatus") as string) || undefined;
    csrf = (form.get("csrf") as string) || undefined;
  } catch {
    // Fallback to JSON body
    try {
      const json = (await req.json()) as { orderId?: string; newStatus?: string; csrf?: string };
      orderId = json.orderId;
      newStatus = json.newStatus;
      csrf = json.csrf;
    } catch {
      // ignore
    }
  }

  // Prefer cookie via Next's cookies() API; fallback to header-based verify
  const jar = await cookies();
  const cookieToken = jar.get("csrf_token")?.value || null;
  if (!(csrf && cookieToken && csrf === cookieToken) && !verifyCsrfToken(csrf, req.headers.get("cookie"))) {
    return NextResponse.json({ error: "Invalid CSRF token" }, { status: 403 });
  }

  orderId = orderId ? sanitizeId(orderId) ?? undefined : undefined;
  newStatus = newStatus ? sanitizeString(newStatus).toUpperCase() : undefined;
  if (!orderId || !newStatus || !VALID_STATUSES.has(newStatus)) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const order = await prisma.order.findUnique({ where: { id: orderId } });
  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  await prisma.order.update({
    where: { id: orderId },
    data: { status: newStatus as any },
  });

  const referer = req.headers.get("referer");
  if (req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ success: true, id: orderId, status: newStatus });
  }
  return NextResponse.redirect(new URL(referer || "/admin/current", process.env.SITE_URL || "http://localhost:3000"));
}


