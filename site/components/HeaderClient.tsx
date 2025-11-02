"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import CartIcon from "@/components/CartIcon";

export default function HeaderClient({ name, logo }: { name: string; logo: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src={logo} alt={`${name} logo`} width={32} height={32} />
          <span className="font-semibold">{name}</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/">Home</Link>
          <Link href="/menu">Menu</Link>
          <CartIcon />
        </nav>
        <button className="md:hidden rounded border px-3 py-1.5" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          ☰
        </button>
      </div>
      {open ? (
        <div className="md:hidden border-t border-gray-200">
          <div className="mx-auto max-w-6xl px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" onClick={() => setOpen(false)}>Home</Link>
              <Link href="/menu" onClick={() => setOpen(false)}>Menu</Link>
            </div>
            <CartIcon />
          </div>
        </div>
      ) : null}
    </header>
  );
}


