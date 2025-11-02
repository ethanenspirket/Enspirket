"use client";

import { useCart } from "@/lib/hooks/useCart";

export default function CartTestPage() {
  const { items, addItem, updateQuantity, removeItem, clearCart, total } = useCart();
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Cart Test</h1>

      <div className="mb-4 flex gap-2">
        <button
          className="btn-primary"
          onClick={() =>
            addItem({ id: "main1", name: "Margherita Pizza", price: 1499, quantity: 1 })
          }
        >
          Add Pizza
        </button>
        <button
          className="chip"
          onClick={() => updateQuantity("main1", (items.find((i) => i.id === "main1")?.quantity ?? 0) + 1)}
        >
          + Pizza
        </button>
        <button className="chip" onClick={() => removeItem("main1")}>Remove Pizza</button>
        <button className="chip" onClick={clearCart}>Clear Cart</button>
      </div>

      <ul className="space-y-2">
        {items.map((i) => (
          <li key={i.id} className="flex items-center justify-between rounded border p-2">
            <div>
              <div className="font-medium">{i.name}</div>
              <div className="text-sm text-zinc-600">Qty: {i.quantity}</div>
            </div>
            <div>${((i.price * i.quantity) / 100).toFixed(2)}</div>
          </li>
        ))}
      </ul>

      <div className="mt-4 text-right font-semibold">Total: ${(total / 100).toFixed(2)}</div>
    </div>
  );
}


