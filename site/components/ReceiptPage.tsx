"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Loading from "@/components/Loading";

type OrderItem = {
  id: string;
  name: string;
  unitPrice: number;
  quantity: number;
  imageUrl?: string | null;
};

type Order = {
  id: string;
  createdAt: string;
  status: string;
  paymentStatus: string;
  currency: string;
  subtotal: number;
  tax: number;
  total: number;
  customer: { name: string | null; email: string | null };
  items: OrderItem[];
};

function formatPrice(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function ReceiptPage() {
  const params = useSearchParams();
  const orderId = params.get("order_id");
  const [loading, setLoading] = useState<boolean>(true);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    async function run() {
      if (!orderId) {
        setError("Missing order_id");
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`/api/orders/${orderId}`, { cache: "no-store" });
        if (!res.ok) {
          const j = await res.json().catch(() => ({}));
          throw new Error(j.error || "Failed to load order");
        }
        const j: Order = await res.json();
        if (mounted) setOrder(j);
      } catch (err) {
        if (mounted) setError(err instanceof Error ? err.message : String(err));
      } finally {
        if (mounted) setLoading(false);
      }
    }
    run();
    return () => {
      mounted = false;
    };
  }, [orderId]);

  const isPaid = useMemo(() => order?.paymentStatus === "PAID", [order]);

  if (loading) return <Loading label="Loading your order…" size="lg" />;

  if (error) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <p className="text-red-600">{error}</p>
        <a href="/menu" className="mt-4 inline-block btn-primary">
          Back to Menu
        </a>
      </div>
    );
  }

  if (!order) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="rounded-xl border p-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500 text-white">✓</div>
          <div>
            <h1 className="text-2xl font-bold">Order Confirmed!</h1>
            <p className="text-sm text-zinc-600">Order ID: {order.id}</p>
          </div>
        </div>

        <div className="mb-4 flex gap-2">
          <span className={`rounded-full px-2 py-1 text-xs ${isPaid ? "bg-green-100 text-green-700" : "bg-zinc-100 text-zinc-700"}`}>
            {order.paymentStatus}
          </span>
          <span className="rounded-full bg-zinc-100 px-2 py-1 text-xs text-zinc-700">{order.status}</span>
        </div>

        {order.customer?.name || order.customer?.email ? (
          <div className="mb-4 text-sm text-zinc-700">
            {order.customer.name ? <div>Name: {order.customer.name}</div> : null}
            {order.customer.email ? <div>Email: {order.customer.email}</div> : null}
          </div>
        ) : null}

        <ul className="mb-4 divide-y rounded border">
          {order.items.map((it) => (
            <li key={it.id} className="flex items-center justify-between p-3 text-sm">
              <div>
                <span className="font-medium">{it.quantity}× {it.name}</span>
              </div>
              <div>{formatPrice(it.unitPrice * it.quantity)}</div>
            </li>
          ))}
        </ul>

        <div className="space-y-1">
          <div className="flex justify-between text-sm text-zinc-700">
            <span>Subtotal</span><span>{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-zinc-700">
            <span>Tax</span><span>{formatPrice(order.tax)}</span>
          </div>
          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span><span>{formatPrice(order.total)}</span>
          </div>
        </div>

        <a href="/menu" className="mt-6 inline-block btn-primary">Continue Shopping</a>
      </div>
    </div>
  );
}


