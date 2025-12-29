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
  const items = await prisma.menuItem.findMany({ orderBy: [{ category: "asc" }, { name: "asc" }] });
  return NextResponse.json({ items });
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
  let category: string | undefined;
  let priceInput: number | string | undefined;
  let desc: string | undefined;
  let image: string | undefined;
  let csrf: string | undefined;

  const contentType = req.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    try {
      const json = (await req.json()) as { name?: string; category?: string; price?: number | string; priceDollars?: number | string; desc?: string; image?: string; csrf?: string };
      name = json.name;
      category = json.category;
      desc = json.desc;
      image = json.image;
      priceInput = (json.priceDollars ?? json.price) as number | string | undefined;
      csrf = json.csrf;
    } catch {
      // ignore
    }
  } else {
    try {
      // Try form data
      const form = await req.formData();
      name = (form.get("name") as string) || undefined;
      category = (form.get("category") as string) || undefined;
      desc = (form.get("desc") as string) || undefined;
      image = (form.get("image") as string) || undefined;
      const priceStr = (form.get("price") as string) || (form.get("priceDollars") as string) || undefined;
      priceInput = priceStr ?? undefined;
      csrf = (form.get("csrf") as string) || undefined;
    } catch {
      // ignore
    }
  }
  // If still missing and not JSON, attempt JSON as a fallback
  if (!name && !category && !desc && !image && !priceInput) {
    try {
      const json = (await req.json()) as { name?: string; category?: string; price?: number | string; priceDollars?: number | string; desc?: string; image?: string; csrf?: string };
      name = json.name ?? name;
      category = json.category ?? category;
      desc = json.desc ?? desc;
      image = json.image ?? image;
      priceInput = (json.priceDollars ?? json.price ?? priceInput) as number | string | undefined;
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
  category = category ? sanitizeString(category) : undefined;
  desc = desc ? sanitizeString(desc) : undefined;
  image = image ? sanitizeString(image) : undefined;

  // Flexible price parsing: accept cents or dollar strings/numbers
  let priceCents: number | undefined;
  if (typeof priceInput === "number") {
    // Heuristic: if looks like dollars (e.g., <= 10000), convert to cents
    if (priceInput > 0 && priceInput < 10000 && !Number.isInteger(priceInput)) {
      priceCents = Math.round(priceInput * 100);
    } else if (priceInput > 0 && Number.isInteger(priceInput)) {
      priceCents = priceInput;
    }
  } else if (typeof priceInput === "string") {
    const trimmed = priceInput.trim().replace(/[$,]/g, "");
    const num = Number(trimmed);
    if (Number.isFinite(num)) {
      if (trimmed.includes(".") || num < 10000) {
        priceCents = Math.round(num * 100);
      } else {
        priceCents = Math.round(num);
      }
    }
  }

  if (!name || !category || !desc || !image || typeof priceCents !== "number" || !Number.isInteger(priceCents) || priceCents <= 0 || priceCents > 1_000_000) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const created = await prisma.menuItem.create({
    data: { name, category, price: priceCents, desc, image },
  });
  return NextResponse.json({ item: created }, { status: 201 });
}


