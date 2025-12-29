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
    <div className="grid grid-cols-1 gap-4 md:gap-6 lg:gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onDishClick?.(item)}
          className="group text-left rounded-xl border border-zinc-200 p-3 md:p-4 lg:p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md hover:ring-2 hover:ring-[rgb(var(--color-accent))]/30"
        >
          <div className="relative h-32 md:h-40 lg:h-48 w-full overflow-hidden rounded-md">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              placeholder="blur"
              blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTAwJScgaGVpZ2h0PScxMDAlJyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnPjxyZWN0IHdpZHRoPScxMDAlJyBoZWlnaHQ9JzEwMCUnIGZpbGw9JyNlZWVlZWUnIC8+PC9zdmc+"
              className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            />
          </div>
          <div className="mt-3 md:mt-4 lg:mt-5 font-medium text-base md:text-lg lg:text-xl">{item.name}</div>
          <div className="text-sm md:text-base lg:text-lg text-zinc-600 line-clamp-2 mt-1 md:mt-2">{item.desc}</div>
          <div className="mt-2 md:mt-3 text-sm md:text-base lg:text-lg font-semibold">{formatPrice(item.price)}</div>
        </button>
      ))}
    </div>
  );
}
