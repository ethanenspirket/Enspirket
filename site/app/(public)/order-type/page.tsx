"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/hooks/useCart";
import Loading from "@/components/Loading";

type OrderType = "DINE_IN" | "TAKE_OUT";

export default function OrderTypePage() {
  const { items, isHydrated } = useCart();
  const [selectedType, setSelectedType] = useState<OrderType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleContinue = async () => {
    if (!selectedType) return;
    
    setIsLoading(true);
    setError(null);
    try {
      const payload = {
        items: items.map((i) => ({ 
          id: i.id, 
          name: i.name, 
          price: i.price, 
          quantity: i.quantity, 
          image: i.image 
        })),
        currency: "usd",
        orderType: selectedType,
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
      const msg = e instanceof Error ? e.message : "Checkout failed";
      setError(msg);
      console.error("Checkout error:", e);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isHydrated) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Select Order Type</h1>
        <Loading label="Loading..." />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-[rgb(var(--color-primary))]">Order Type</h1>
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
      <h1 className="text-3xl font-bold mb-2 text-[rgb(var(--color-primary))]">Select Order Type</h1>
      <p className="text-zinc-600 mb-8">How would you like to receive your order?</p>

      <div className="space-y-4 mb-8">
        <button
          type="button"
          onClick={() => setSelectedType("DINE_IN")}
          className={`w-full p-6 rounded-lg border-2 transition-all text-left ${
            selectedType === "DINE_IN"
              ? "border-[rgb(var(--color-accent))] bg-[rgb(var(--color-accent))]/10 shadow-md"
              : "border-zinc-200 bg-white hover:border-[rgb(var(--color-primary))] hover:shadow-sm"
          }`}
        >
          <div className="flex items-center gap-4">
            <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              selectedType === "DINE_IN"
                ? "border-[rgb(var(--color-accent))] bg-[rgb(var(--color-accent))]"
                : "border-zinc-300"
            }`}>
              {selectedType === "DINE_IN" && (
                <div className="w-3 h-3 rounded-full bg-white" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-zinc-900 mb-1">Dine In</h3>
              <p className="text-zinc-600 text-sm">Enjoy your meal at our restaurant</p>
            </div>
            <svg className="w-8 h-8 text-[rgb(var(--color-accent))]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setSelectedType("TAKE_OUT")}
          className={`w-full p-6 rounded-lg border-2 transition-all text-left ${
            selectedType === "TAKE_OUT"
              ? "border-[rgb(var(--color-accent))] bg-[rgb(var(--color-accent))]/10 shadow-md"
              : "border-zinc-200 bg-white hover:border-[rgb(var(--color-primary))] hover:shadow-sm"
          }`}
        >
          <div className="flex items-center gap-4">
            <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              selectedType === "TAKE_OUT"
                ? "border-[rgb(var(--color-accent))] bg-[rgb(var(--color-accent))]"
                : "border-zinc-300"
            }`}>
              {selectedType === "TAKE_OUT" && (
                <div className="w-3 h-3 rounded-full bg-white" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-zinc-900 mb-1">Take Out</h3>
              <p className="text-zinc-600 text-sm">Pick up your order to go</p>
            </div>
            <svg className="w-8 h-8 text-[rgb(var(--color-accent))]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
        </button>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="flex gap-4">
        <Link
          href="/cart"
          className="flex-1 rounded-md border border-zinc-300 bg-white px-6 py-3 text-center font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
        >
          Back to Cart
        </Link>
        <button
          type="button"
          onClick={handleContinue}
          disabled={!selectedType || isLoading}
          className="flex-1 rounded-md bg-[rgb(var(--color-accent))] px-6 py-3 text-white font-semibold shadow-md hover:shadow-lg hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
        >
          {isLoading ? "Processing..." : "Continue to Checkout"}
        </button>
      </div>
    </div>
  );
}

