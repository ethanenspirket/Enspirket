import { prisma } from "@/lib/prisma";
import { MenuItem } from "@/lib/types";

export async function loadMenu(): Promise<MenuItem[]> {
  const records = await prisma.menuItem.findMany({
    orderBy: [{ category: "asc" }, { name: "asc" }],
  });
  return records.map((r) => ({
    id: r.id,
    name: r.name,
    category: r.category,
    price: r.price,
    desc: r.desc,
    image: r.image,
  }));
}

export async function listCategories(items?: MenuItem[]): Promise<string[]> {
  // Prefer explicit categories when available in DB
  const cats = await prisma.menuCategory.findMany({ orderBy: { name: "asc" } });
  if (cats.length > 0) {
    return cats.map((c) => c.name);
  }
  // Fallback: derive from items (or load menu if not provided)
  const data = items ?? (await loadMenu());
  const set = new Set<string>();
  for (const item of data) {
    set.add(item.category);
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}


