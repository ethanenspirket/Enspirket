import { prisma } from "@/lib/prisma";

export async function seedTestData() {
  // Placeholder global seeding if needed
}

export async function cleanupTestData() {
  // Clean up test orders created with customerEmail "test@example.com"
  await prisma.order.deleteMany({ where: { customerEmail: "test@example.com" } });
}

export async function createTestOrder() {
  const order = await prisma.order.create({
    data: {
      status: "COMPLETED",
      paymentStatus: "PAID",
      currency: "usd",
      subtotal: 2398,
      tax: 0,
      total: 2398,
      customerName: "Test User",
      customerEmail: "test@example.com",
      items: {
        create: [
          { name: "Garlic Bread", unitPrice: 599, quantity: 2, imageUrl: "/images/garlic-bread.svg" },
          { name: "Margherita Pizza", unitPrice: 1200, quantity: 1, imageUrl: "/images/margherita.svg" },
        ],
      },
    },
  });
  return order;
}



