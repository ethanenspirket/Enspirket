"use client";

import { useMemo, useState } from "react";
import type { MenuItem } from "@/lib/types";
import CategoryChips from "@/components/CategoryChips";
import MenuGrid from "@/components/MenuGrid";
import dynamic from "next/dynamic";
const DishModal = dynamic(() => import("@/components/DishModal"), { ssr: false, loading: () => <div className="py-8 text-center text-sm text-zinc-600">Loading…</div> });
import { useCart } from "@/lib/hooks/useCart";

type Props = {
  items: MenuItem[];
  categories: string[];
};

export default function MenuClient({ items, categories }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const { addItem } = useCart();

  const filtered = useMemo(() => {
    if (!selectedCategory) return items;
    return items.filter((i) => i.category === selectedCategory);
  }, [items, selectedCategory]);

  return (
    <div>
      <div className="mb-8 md:mb-12 lg:mb-16">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-3 lg:mb-4 text-[rgb(var(--color-primary))]">Our Menu</h1>
        <p className="text-sm md:text-base lg:text-lg text-zinc-600">{filtered.length} {filtered.length === 1 ? 'item' : 'items'} available</p>
      </div>

      <div className="mb-8 md:mb-12 lg:mb-16">
        <CategoryChips
          categories={categories}
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />
      </div>

      <MenuGrid
        items={filtered}
        onDishClick={(dish) => {
          setSelectedDish(dish);
        }}
      />

      <DishModal
        dish={selectedDish}
        onClose={() => setSelectedDish(null)}
        onAddToCart={(dish, qty) => {
          addItem({ id: dish.id, name: dish.name, price: dish.price, quantity: qty, image: dish.image });
          setSelectedDish(null);
        }}
      />
    </div>
  );
}
