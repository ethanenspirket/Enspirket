import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_req: NextRequest, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!id || typeof id !== "string") {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true },
  });

  if (!order) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const body = {
    id: order.id,
    createdAt: order.createdAt,
    status: order.status,
    paymentStatus: order.paymentStatus,
    currency: order.currency,
    subtotal: order.subtotal,
    tax: order.tax,
    total: order.total,
    customer: {
      name: order.customerName ?? null,
      email: order.customerEmail ?? null,
    },
    items: order.items.map((it) => ({
      id: it.id,
      name: it.name,
      unitPrice: it.unitPrice,
      quantity: it.quantity,
      imageUrl: it.imageUrl,
    })),
  };

  const res = NextResponse.json(body, { status: 200 });
  res.headers.set("Cache-Control", "public, max-age=60, stale-while-revalidate=300");
  return res;
}


