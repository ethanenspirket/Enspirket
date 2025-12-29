import { prisma } from "@/lib/prisma";
import StatusForm from "@/components/StatusForm";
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

export default async function AdminCurrentPage() {
  const orders = await prisma.order.findMany({
    where: { status: { in: [OrderStatus.PENDING, OrderStatus.PREPARING] } },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  if (orders.length === 0) {
    return <p className="text-sm text-zinc-600">No current orders.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b text-zinc-500">
          <tr>
            <th className="py-2 pr-4">Order Time</th>
            <th className="py-2 pr-4">Items</th>
            <th className="py-2 pr-4">Customer</th>
            <th className="py-2 pr-4">Total</th>
            <th className="py-2 pr-4">Payment</th>
            <th className="py-2 pr-4">Status</th>
            <th className="py-2 pr-0 text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => {
            const nextStatus =
              order.status === OrderStatus.PENDING
                ? OrderStatus.PREPARING
                : OrderStatus.COMPLETED;
            const actionLabel =
              order.status === OrderStatus.PENDING
                ? "Start Preparing"
                : "Mark Complete";
            return (
              <tr key={order.id} className="border-b last:border-0">
                <td className="py-3 pr-4 align-top">
                  {new Date(order.createdAt).toLocaleString()}
                </td>
                <td className="py-3 pr-4 align-top">
                  {summarizeItems(order.items)}
                </td>
                <td className="py-3 pr-4 align-top">
                  {order.customerName || "—"}
                </td>
                <td className="py-3 pr-4 align-top">
                  {formatMoney(order.total, order.currency)}
                </td>
                <td className="py-3 pr-4 align-top">
                  {order.paymentStatus}
                </td>
                <td className="py-3 pr-4 align-top">{order.status}</td>
                <td className="py-3 pr-0 align-top text-right">
                  <StatusForm
                    orderId={order.id}
                    nextStatus={nextStatus}
                    label={actionLabel}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}


