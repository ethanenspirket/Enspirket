"use client";

import Link from "next/link";
import { useCart } from "@/lib/hooks/useCart";

export default function CartIcon() {
  const { items } = useCart();
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  return (
    <Link href="/cart" className="relative inline-flex items-center">
      <span aria-hidden>🛒</span>
      {count > 0 && (
        <span className="absolute -top-1 -right-2 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[rgb(var(--color-accent))] px-1 text-[10px] font-semibold text-white">
          {count}
        </span>
      )}
      <span className="sr-only">Open cart</span>
    </Link>
  );
}


