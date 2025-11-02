import { prisma } from "@/lib/prisma";

async function main() {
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


