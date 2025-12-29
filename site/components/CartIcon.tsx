"use client";

import Link from "next/link";
import { useCart } from "@/lib/hooks/useCart";

export default function CartIcon() {
  const { items } = useCart();
  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  return (
    <Link href="/cart" className="relative inline-flex items-center justify-center p-2 rounded-md hover:bg-white/10 transition-colors min-w-[40px] min-h-[40px]">
      <svg 
        className="w-7 h-7 text-white" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        viewBox="0 0 24 24" 
        aria-hidden="true"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" 
        />
      </svg>
      {count > 0 && (
        <span 
          className="absolute inline-flex items-center justify-center rounded-full bg-[rgb(var(--color-accent))] text-white shadow-lg border-2 border-white font-bold"
          style={{
            bottom: '-2px',
            right: '-2px',
            height: '18px',
            minWidth: '18px',
            fontSize: '10px',
            padding: '0 4px'
          }}
        >
          {count}
        </span>
      )}
      <span className="sr-only">Open cart</span>
    </Link>
  );
}


