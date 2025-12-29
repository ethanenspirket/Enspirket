"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { MenuItem } from "@/lib/types";
import { validateQuantity } from "@/lib/utils/validation";
import { useToast } from "@/lib/hooks/useToast";

type Props = {
  dish: MenuItem | null;
  onClose: () => void;
  onAddToCart: (dish: MenuItem, quantity: number) => void;
};

export default function DishModal({ dish, onClose, onAddToCart }: Props) {
  const [quantity, setQuantity] = useState<number>(1);
  const { showToast, ToastHost } = useToast();

  useEffect(() => {
    setQuantity(1);
  }, [dish]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!dish) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0 bg-black/50" />
      <div
        className="relative z-10 w-full sm:max-w-md sm:rounded-xl bg-white shadow-2xl h-full sm:h-auto overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          className="absolute right-4 top-4 z-20 rounded-full p-2 text-zinc-600 hover:bg-zinc-100 transition-colors"
          onClick={onClose}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative h-64 md:h-80 lg:h-96 w-full overflow-hidden">
          <Image src={dish.image} alt={dish.name} fill className="object-cover" />
        </div>

        <div className="p-6 md:p-8 lg:p-10">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-zinc-900 mb-2 md:mb-3 lg:mb-4">{dish.name}</h2>
          <p className="text-sm md:text-base lg:text-lg text-zinc-600 mb-4 md:mb-5 lg:mb-6 leading-relaxed">{dish.desc}</p>
          <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-[rgb(var(--color-primary))] mb-6 md:mb-8 lg:mb-10">${(dish.price / 100).toFixed(2)}</div>

          <div className="mb-6 md:mb-8 lg:mb-10">
            <label className="block text-sm md:text-base lg:text-lg font-medium text-zinc-700 mb-2 md:mb-3">Quantity</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="h-10 w-10 rounded-md border border-zinc-300 bg-white hover:bg-zinc-50 hover:border-[rgb(var(--color-primary))] transition-colors flex items-center justify-center font-medium text-zinc-700"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <input
                type="number"
                min={1}
                max={99}
                value={quantity}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  if (Number.isFinite(v)) setQuantity(Math.min(99, Math.max(1, v)));
                }}
                className="w-20 rounded-md border border-zinc-300 px-3 py-2 text-center font-medium focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]/20 focus:border-[rgb(var(--color-primary))]"
              />
              <button
                type="button"
                className="h-10 w-10 rounded-md border border-zinc-300 bg-white hover:bg-zinc-50 hover:border-[rgb(var(--color-primary))] transition-colors flex items-center justify-center font-medium text-zinc-700"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          </div>

          <button
            type="button"
            className="w-full rounded-md bg-[rgb(var(--color-accent))] px-6 py-3 md:px-8 md:py-4 lg:px-10 lg:py-5 text-white font-semibold text-base md:text-lg lg:text-xl shadow-md hover:shadow-lg hover:opacity-95 transition-all"
            onClick={() => {
              if (!validateQuantity(quantity)) {
                showToast("Please enter a valid quantity (1-99)", "error");
                return;
              }
              onAddToCart(dish, quantity);
              showToast("Added to cart", "success");
              onClose();
            }}
          >
            Add to Cart
          </button>
        </div>
        <ToastHost />
      </div>
    </div>
  );
}


