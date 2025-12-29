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
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const { showToast, ToastHost } = useToast();

  const handleCheckout = () => {
    if (items.length === 0) return;
    // Redirect to order type selection page
    window.location.href = "/order-type";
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
        <h1 className="text-3xl font-bold mb-6 text-[rgb(var(--color-primary))]">Your Cart</h1>
        <div className="text-center py-12 rounded-lg border border-zinc-200 bg-zinc-50">
          <p className="text-zinc-600 mb-4">Your cart is empty.</p>
          <Link href="/menu" className="inline-block rounded-md bg-[rgb(var(--color-primary))] px-6 py-2 text-white font-medium hover:opacity-90 transition-opacity">
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-[rgb(var(--color-primary))]">Your Cart</h1>

      <div className="space-y-3 mb-6">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-lg border border-zinc-200 bg-white shadow-sm hover:shadow-md transition-shadow">
            <div className="relative h-20 w-20 sm:h-16 sm:w-16 overflow-hidden rounded-lg bg-zinc-100 flex-shrink-0">
              {item.image ? (
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              ) : null}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-zinc-900 mb-1">{item.name}</div>
              <div className="text-sm text-zinc-600">{formatPrice(item.price)} each</div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                className="h-9 w-9 rounded-md border border-zinc-300 bg-white hover:bg-zinc-50 hover:border-[rgb(var(--color-primary))] transition-colors flex items-center justify-center font-medium text-zinc-700"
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
                className="w-16 rounded-md border border-zinc-300 px-2 py-1 text-center text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]/20 focus:border-[rgb(var(--color-primary))]"
              />
              <button
                type="button"
                className="h-9 w-9 rounded-md border border-zinc-300 bg-white hover:bg-zinc-50 hover:border-[rgb(var(--color-primary))] transition-colors flex items-center justify-center font-medium text-zinc-700"
                onClick={() => updateQuantity(item.id, Math.min(99, item.quantity + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="text-sm font-semibold text-zinc-900 min-w-[60px] text-right">
                {formatPrice(item.price * item.quantity)}
              </div>
              <button
                type="button"
                className="rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-sm text-red-700 hover:bg-red-100 hover:border-red-300 transition-colors"
                onClick={() => {
                  setConfirmId(item.id);
                }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 space-y-2 mb-4">
        <div className="flex justify-between text-sm text-zinc-700">
          <span>Subtotal</span>
          <span className="font-medium">{formatPrice(total)}</span>
        </div>
        <div className="flex justify-between text-sm text-zinc-700">
          <span>Tax</span>
          <span className="font-medium">{formatPrice(0)}</span>
        </div>
        <div className="border-t border-zinc-300 pt-2 mt-2 flex justify-between text-lg font-bold text-[rgb(var(--color-primary))]">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>
      </div>

      {error ? (
        <div className="mb-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <button
        type="button"
        className="w-full rounded-md bg-[rgb(var(--color-accent))] px-6 py-3 text-white font-semibold shadow-md hover:shadow-lg hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
        onClick={handleCheckout}
        disabled={items.length === 0}
      >
        Proceed to Checkout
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


