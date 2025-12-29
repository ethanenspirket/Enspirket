import { prisma } from "@/lib/prisma";
import fs from "fs";
import path from "path";

async function main() {
  // Seed menu items from data/menu.json if empty
  const menuCount = await prisma.menuItem.count();
  const categoryCount = await prisma.menuCategory.count();
  if (categoryCount === 0) {
    try {
      const filePath = path.join(process.cwd(), "data", "menu.json");
      const raw = fs.readFileSync(filePath, "utf8");
      const items = JSON.parse(raw) as Array<{
        id: string;
        name: string;
        category: string;
        price: number;
        desc: string;
        image: string;
      }>;
      const set = new Set<string>();
      for (const i of items) set.add(i.category);
      const categories = Array.from(set).map((name) => ({ name }));
      if (categories.length > 0) {
        await prisma.menuCategory.createMany({ data: categories });
        console.log(`Seeded ${categories.length} categories`);
      }
    } catch (e) {
      console.warn("Skipping category seed due to error:", e);
    }
  }
  if (menuCount === 0) {
    try {
      const filePath = path.join(process.cwd(), "data", "menu.json");
      const raw = fs.readFileSync(filePath, "utf8");
      const items = JSON.parse(raw) as Array<{
        id: string;
        name: string;
        category: string;
        price: number;
        desc: string;
        image: string;
      }>;
      if (Array.isArray(items) && items.length > 0) {
        await prisma.menuItem.createMany({
          data: items.map((i) => ({
            id: i.id,
            name: i.name,
            category: i.category,
            price: i.price,
            desc: i.desc,
            image: i.image,
          })),
        });
        console.log(`Seeded ${items.length} menu items`);
      }
    } catch (e) {
      console.warn("Skipping menu seed due to error:", e);
    }
  }

  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();

  // Order 1: PENDING, PAID, 2 items
  await prisma.order.create({
    data: {
      status: "PENDING",
      paymentStatus: "PAID",
      stripeSessionId: null,
      stripePaymentId: null,
      currency: "usd",
      subtotal: 599 + 1499,
      tax: 0,
      total: 599 + 1499,
      customerName: "Alice",
      customerEmail: "alice@example.com",
      items: {
        create: [
          { name: "Garlic Bread", unitPrice: 599, quantity: 1, imageUrl: "/images/garlic-bread.jpg" },
          { name: "Margherita Pizza", unitPrice: 1499, quantity: 1, imageUrl: "/images/margherita.jpg" },
        ],
      },
    },
  });

  // Order 2: PREPARING, PAID, 1 item
  await prisma.order.create({
    data: {
      status: "PREPARING",
      paymentStatus: "PAID",
      currency: "usd",
      subtotal: 1399,
      tax: 0,
      total: 1399,
      customerName: "Bob",
      customerEmail: "bob@example.com",
      items: { create: [{ name: "Pasta Alfredo", unitPrice: 1399, quantity: 1, imageUrl: "/images/alfredo.jpg" }] },
    },
  });

  // Order 3: COMPLETED, PAID, 3 items
  await prisma.order.create({
    data: {
      status: "COMPLETED",
      paymentStatus: "PAID",
      currency: "usd",
      subtotal: 599 + 799 + 1499,
      tax: 0,
      total: 599 + 799 + 1499,
      customerName: "Carol",
      customerEmail: "carol@example.com",
      items: {
        create: [
          { name: "Garlic Bread", unitPrice: 599, quantity: 1, imageUrl: "/images/garlic-bread.jpg" },
          { name: "Tomato Soup", unitPrice: 799, quantity: 1, imageUrl: "/images/tomato-soup.jpg" },
          { name: "Margherita Pizza", unitPrice: 1499, quantity: 1, imageUrl: "/images/margherita.jpg" },
        ],
      },
    },
  });

  // TEMP TEST DATA: Additional current orders (remove later)
  // Order 4: PENDING, PAID, 2 items
  await prisma.order.create({
    data: {
      status: "PENDING",
      paymentStatus: "PAID",
      currency: "usd",
      subtotal: 799 + 599,
      tax: 0,
      total: 799 + 599,
      customerName: "Test User 1",
      customerEmail: "test1@example.com",
      items: {
        create: [
          { name: "Tomato Soup", unitPrice: 799, quantity: 1, imageUrl: "/images/tomato-soup.svg" },
          { name: "Garlic Bread", unitPrice: 599, quantity: 1, imageUrl: "/images/garlic-bread.svg" },
        ],
      },
    },
  });

  // Order 5: PREPARING, PAID, 1 item (qty 2)
  await prisma.order.create({
    data: {
      status: "PREPARING",
      paymentStatus: "PAID",
      currency: "usd",
      subtotal: 1499 * 2,
      tax: 0,
      total: 1499 * 2,
      customerName: "Test User 2",
      customerEmail: "test2@example.com",
      items: {
        create: [
          { name: "Margherita Pizza", unitPrice: 1499, quantity: 2, imageUrl: "/images/margherita.svg" },
        ],
      },
    },
  });
}

main()
  .then(async () => {
    console.log("Seed complete");
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });


