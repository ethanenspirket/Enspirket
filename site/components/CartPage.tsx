"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/hooks/useCart";
import { validateQuantity } from "@/lib/utils/validation";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { useToast } from "@/lib/hooks/useToast";
import Loading from "@/components/Loading";

function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function CartPage() {
  const { items, updateQuantity, removeItem, total, isHydrated } = useCart();
  const [error, setError] = useState<string | null>(null);
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const { showToast, ToastHost } = useToast();

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setError(null);
    setIsCheckoutLoading(true);
    try {
      const payload = {
        items: items.map((i) => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity, image: i.image })),
        currency: "usd",
      };
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || "Checkout failed");
      }
      const j = (await res.json()) as { url?: string };
      if (j.url) {
        window.location.href = j.url;
        return;
      }
      throw new Error("No checkout URL returned");
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setError(msg);
      showToast(msg, "error");
    } finally {
      setIsCheckoutLoading(false);
    }
  };

  if (!isHydrated) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
        <Loading label="Loading cart…" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
        <p className="text-zinc-600">Your cart is empty.</p>
        <Link href="/menu" className="mt-4 inline-block btn-primary">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      <ul className="divide-y rounded border">
        {items.map((item) => (
          <li key={item.id} className="flex flex-col sm:flex-row sm:items-center gap-3 p-3">
            <div className="relative h-16 w-16 overflow-hidden rounded bg-zinc-100">
              {item.image ? (
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              ) : null}
            </div>
            <div className="flex-1">
              <div className="font-medium">{item.name}</div>
              <div className="text-sm text-zinc-600">{formatPrice(item.price)}</div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="h-8 w-8 rounded border"
                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <input
                type="number"
                min={1}
                max={99}
                value={item.quantity}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  if (!Number.isFinite(v)) return;
                  const next = Math.min(99, Math.max(1, v));
                  if (!validateQuantity(next)) {
                    showToast("Invalid quantity", "error");
                    return;
                  }
                  updateQuantity(item.id, next);
                  showToast("Quantity updated", "success");
                }}
                className="w-14 rounded border px-2 py-1 text-center"
              />
              <button
                type="button"
                className="h-8 w-8 rounded border"
                onClick={() => updateQuantity(item.id, Math.min(99, item.quantity + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              className="ml-3 rounded border px-2 py-1 text-sm"
              onClick={() => {
                setConfirmId(item.id);
              }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-4 space-y-1">
        <div className="flex justify-between text-sm text-zinc-700">
          <span>Subtotal</span>
          <span>{formatPrice(total)}</span>
        </div>
        <div className="flex justify-between text-sm text-zinc-700">
          <span>Tax</span>
          <span>{formatPrice(0)}</span>
        </div>
        <div className="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      {error ? (
        <div className="mt-3 rounded border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <button
        type="button"
        className="mt-4 w-full rounded-md bg-[rgb(var(--color-primary))] px-4 py-2 text-white hover:opacity-90 disabled:opacity-60"
        onClick={handleCheckout}
        disabled={isCheckoutLoading || items.length === 0}
      >
        {isCheckoutLoading ? "Processing..." : "Checkout"}
      </button>
      <ConfirmDialog
        isOpen={!!confirmId}
        title="Remove item"
        message="Are you sure you want to remove this item from your cart?"
        onCancel={() => setConfirmId(null)}
        onConfirm={() => {
          if (confirmId) removeItem(confirmId);
          setConfirmId(null);
        }}
      />
      <ToastHost />
    </div>
  );
}


