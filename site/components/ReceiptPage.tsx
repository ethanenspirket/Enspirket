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
      <div className="rounded-xl border border-zinc-200 bg-white shadow-lg p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-md">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-zinc-900">Order Confirmed!</h1>
            <p className="text-sm text-zinc-600 mt-1">Order ID: {order.id}</p>
          </div>
        </div>

        <div className="mb-6 flex gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${isPaid ? "bg-green-100 text-green-700" : "bg-zinc-100 text-zinc-700"}`}>
            {order.paymentStatus}
          </span>
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">{order.status}</span>
        </div>

        {order.customer?.name || order.customer?.email ? (
          <div className="mb-6 p-4 rounded-lg bg-zinc-50 border border-zinc-200 text-sm text-zinc-700 space-y-1">
            {order.customer.name ? <div><span className="font-medium">Name:</span> {order.customer.name}</div> : null}
            {order.customer.email ? <div><span className="font-medium">Email:</span> {order.customer.email}</div> : null}
          </div>
        ) : null}

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-zinc-900 mb-3">Order Items</h2>
          <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200">
            {order.items.map((it) => (
              <li key={it.id} className="flex items-center justify-between p-4 text-sm hover:bg-zinc-50 transition-colors">
                <div>
                  <span className="font-medium text-zinc-900">{it.quantity}× {it.name}</span>
                </div>
                <div className="font-semibold text-zinc-900">{formatPrice(it.unitPrice * it.quantity)}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6 rounded-lg border border-zinc-200 bg-zinc-50 p-4 space-y-2">
          <div className="flex justify-between text-sm text-zinc-700">
            <span>Subtotal</span><span className="font-medium">{formatPrice(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-zinc-700">
            <span>Tax</span><span className="font-medium">{formatPrice(order.tax)}</span>
          </div>
          <div className="border-t border-zinc-300 pt-2 mt-2 flex justify-between text-lg font-bold text-[rgb(var(--color-primary))]">
            <span>Total</span><span>{formatPrice(order.total)}</span>
          </div>
        </div>

        <a href="/menu" className="inline-block w-full sm:w-auto rounded-md bg-[rgb(var(--color-primary))] px-6 py-3 text-white font-semibold text-center hover:opacity-90 transition-opacity shadow-md hover:shadow-lg">
          Continue Shopping
        </a>
      </div>
    </div>
  );
}


