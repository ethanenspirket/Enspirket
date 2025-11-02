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
        className="relative z-10 w-full sm:max-w-md sm:rounded-xl bg-white p-4 shadow-lg h-full sm:h-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          className="absolute right-3 top-3 rounded p-1 text-zinc-600 hover:bg-zinc-100"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="relative mb-4 h-48 w-full overflow-hidden rounded-md">
          <Image src={dish.image} alt={dish.name} fill className="object-cover" />
        </div>

        <h2 className="text-2xl font-bold">{dish.name}</h2>
        <p className="mt-1 text-sm text-zinc-700">{dish.desc}</p>
        <div className="mt-2 text-xl">${(dish.price / 100).toFixed(2)}</div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            className="h-9 w-9 rounded border"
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
            className="w-14 rounded border px-2 py-1 text-center"
          />
          <button
            type="button"
            className="h-9 w-9 rounded border"
            onClick={() => setQuantity((q) => Math.min(99, q + 1))}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        <button
          type="button"
          className="mt-4 w-full rounded-md bg-[rgb(var(--color-primary))] px-4 py-2 text-white hover:opacity-90"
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
        <ToastHost />
      </div>
    </div>
  );
}


