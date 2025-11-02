"use client";

import Image from "next/image";
import type { MenuItem } from "@/lib/types";

function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

type Props = {
  items: MenuItem[];
  onDishClick?: (item: MenuItem) => void;
};

export default function MenuGrid({ items, onDishClick }: Props) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onDishClick?.(item)}
          className="text-left rounded-xl border p-3 hover:shadow-lg transition-shadow"
        >
          <div className="relative h-32 w-full overflow-hidden rounded-md">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              placeholder="blur"
              blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTAwJScgaGVpZ2h0PScxMDAlJyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnPjxyZWN0IHdpZHRoPScxMDAlJyBoZWlnaHQ9JzEwMCUnIGZpbGw9JyNlZWVlZWUnIC8+PC9zdmc+"
              className="object-cover"
            />
          </div>
          <div className="mt-3 font-medium">{item.name}</div>
          <div className="text-sm text-zinc-600 line-clamp-2">{item.desc}</div>
          <div className="mt-2 text-sm">{formatPrice(item.price)}</div>
        </button>
      ))}
    </div>
  );
}
