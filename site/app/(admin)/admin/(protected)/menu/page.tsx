import { prisma } from "@/lib/prisma";
import AdminMenuClient from "@/components/AdminMenuClient";

export default async function AdminMenuPage() {
  const items = await prisma.menuItem.findMany({ orderBy: [{ category: "asc" }, { name: "asc" }] });
  const mapped = items.map((r) => ({ id: r.id, name: r.name, category: r.category, price: r.price, desc: r.desc, image: r.image }));
  return (
    <div>
      <AdminMenuClient initialItems={mapped} />
    </div>
  );
}


