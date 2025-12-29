"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import CartIcon from "@/components/CartIcon";

export default function HeaderClient({ name, logo }: { name: string; logo: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 shadow-sm bg-gradient-to-r from-[rgb(var(--color-primary))] to-[rgb(var(--color-accent))] text-white">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src={logo} alt={`${name} logo`} width={32} height={32} />
          <span className="font-semibold">{name}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-white/90 hover:text-white">Home</Link>
          <Link href="/menu" className="text-white/90 hover:text-white">Menu</Link>
          <CartIcon />
        </nav>
        <button
          className="md:hidden rounded border border-white/30 px-3 py-1.5 text-white/90 hover:text-white"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          ☰
        </button>
      </div>
      {open ? (
        <div className="md:hidden border-t border-white/20 bg-white/5 backdrop-blur">
          <div className="mx-auto max-w-6xl px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-white" onClick={() => setOpen(false)}>Home</Link>
              <Link href="/menu" className="text-white" onClick={() => setOpen(false)}>Menu</Link>
            </div>
            <CartIcon />
          </div>
        </div>
      ) : null}
    </header>
  );
}


