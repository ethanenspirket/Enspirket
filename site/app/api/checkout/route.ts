import { NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { env } from "@/lib/env";

type CheckoutItem = {
  id: string;
  name: string;
  price: number; // cents
  quantity: number;
  image?: string | null;
};

type CheckoutBody = {
  items: CheckoutItem[];
  currency?: string; // e.g. "usd"
  customer?: { name?: string; email?: string };
  orderType?: "DINE_IN" | "TAKE_OUT";
};

export async function POST(req: Request) {
  try {
    // Simple in-memory rate limiting per IP (non-persistent, per-instance)
    const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0] || "unknown";
    // @ts-expect-error attach to globalThis for simple memory store
    globalThis.__rate = globalThis.__rate || new Map<string, { count: number; ts: number }>();
    // @ts-expect-error
    const store: Map<string, { count: number; ts: number }> = globalThis.__rate;
    const now = Date.now();
    const windowMs = 15 * 60 * 1000;
    const limit = 100;
    const rec = store.get(ip);
    if (!rec || now - rec.ts > windowMs) {
      store.set(ip, { count: 1, ts: now });
    } else {
      if (rec.count >= limit) {
        return NextResponse.json({ error: "Too many requests" }, { status: 429 });
      }
      rec.count += 1;
      store.set(ip, rec);
    }
    const body = (await req.json()) as CheckoutBody;

    // Basic validation
    if (!body || !Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const items: CheckoutItem[] = [];
    for (const it of body.items) {
      if (!it || typeof it.name !== "string" || typeof it.price !== "number" || typeof it.quantity !== "number") {
        return NextResponse.json({ error: "Invalid item payload" }, { status: 400 });
      }
      if (it.price <= 0 || it.quantity <= 0) {
        return NextResponse.json({ error: "Invalid item amounts" }, { status: 400 });
      }
      items.push({ id: it.id, name: it.name, price: Math.floor(it.price), quantity: Math.floor(it.quantity), image: it.image ?? null });
    }

    const currency = (body.currency || "usd").toLowerCase();
    const subtotal = items.reduce((sum, it) => sum + it.price * it.quantity, 0);
    const tax = 0;
    const total = subtotal + tax;

    // Create order in DB
    const order = await prisma.order.create({
      data: {
        status: "PENDING",
        paymentStatus: "PENDING",
        orderType: body.orderType ?? null,
        currency,
        subtotal,
        tax,
        total,
        customerName: body.customer?.name ?? null,
        customerEmail: body.customer?.email ?? null,
        items: {
          create: items.map((it) => ({
            name: it.name,
            unitPrice: it.price,
            quantity: it.quantity,
            imageUrl: it.image ?? null,
          })),
        },
      },
    });

    const stripe = new Stripe(env.STRIPE_SECRET_KEY);
    const siteUrl = env.SITE_URL;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      success_url: `${siteUrl}/receipt?order_id=${order.id}`,
      cancel_url: `${siteUrl}/cart?canceled=1`,
      metadata: { order_id: order.id },
      line_items: items.map((it) => ({
        quantity: it.quantity,
        price_data: {
          currency,
          unit_amount: it.price,
          product_data: {
            name: it.name,
            images: it.image ? [it.image] : [],
          },
        },
      })),
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { stripeSessionId: session.id },
    });

    return NextResponse.json({ url: session.url }, { status: 200 });
  } catch (err) {
    console.error("/api/checkout error", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}


