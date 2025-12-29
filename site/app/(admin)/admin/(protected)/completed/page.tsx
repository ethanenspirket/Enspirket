import { prisma } from "@/lib/prisma";
import { OrderStatus } from "@prisma/client";

function formatMoney(amount: number, currency: string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  }).format(amount / 100);
}

function summarizeItems(items: { name: string; quantity: number }[]) {
  return items.map((i) => `${i.quantity}x ${i.name}`).join(", ");
}

export default async function AdminCompletedPage() {
  const orders = await prisma.order.findMany({
    where: { status: OrderStatus.COMPLETED },
    include: { items: true },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  if (orders.length === 0) {
    return <p className="text-sm text-zinc-600">No completed orders yet.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b text-zinc-500">
          <tr>
            <th className="py-2 pr-4">Order Time</th>
            <th className="py-2 pr-4">Order ID</th>
            <th className="py-2 pr-4">Items</th>
            <th className="py-2 pr-4">Customer</th>
            <th className="py-2 pr-4">Total</th>
            <th className="py-2 pr-4">Payment</th>
            <th className="py-2 pr-0">Completed At</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b last:border-0">
              <td className="py-3 pr-4 align-top">
                {new Date(order.createdAt).toLocaleString()}
              </td>
              <td className="py-3 pr-4 align-top">
                <code className="rounded bg-zinc-100 px-1 py-0.5 text-[11px]">
                  {order.id.slice(0, 8)}
                </code>
              </td>
              <td className="py-3 pr-4 align-top">
                {summarizeItems(order.items)}
              </td>
              <td className="py-3 pr-4 align-top">{order.customerName || "—"}</td>
              <td className="py-3 pr-4 align-top">
                {formatMoney(order.total, order.currency)}
              </td>
              <td className="py-3 pr-4 align-top">{order.paymentStatus}</td>
              <td className="py-3 pr-0 align-top">
                {new Date(order.updatedAt).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


