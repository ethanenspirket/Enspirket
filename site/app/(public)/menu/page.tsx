import { loadMenu, listCategories } from "@/lib/menu";
import MenuClient from "@/components/MenuClient";
import type { Metadata } from "next";

export const revalidate = false;

export default async function MenuPage() {
  const items = await loadMenu();
  const categories = await listCategories(items);
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <MenuClient items={items} categories={categories} />
    </div>
  );
}

export const metadata: Metadata = {
  title: "Menu",
  description: "Browse our menu",
};
