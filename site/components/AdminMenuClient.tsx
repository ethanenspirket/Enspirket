"use client";

import { useEffect, useMemo, useState } from "react";
import type { MenuItem } from "@/lib/types";
import { useToast } from "@/lib/hooks/useToast";

type Props = {
  initialItems: MenuItem[];
};

type Category = { id: string; name: string };

export default function AdminMenuClient({ initialItems }: Props) {
  const [items, setItems] = useState<MenuItem[]>(initialItems);
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategory, setNewCategory] = useState<string>("");
  const [csrf, setCsrf] = useState<string>("");
  const [form, setForm] = useState({
    name: "",
    category: "",
    priceDollars: "",
    desc: "",
    image: "",
  });
  const { showToast, ToastHost } = useToast();

  useEffect(() => {
    // Always fetch a fresh CSRF token on load to avoid stale cached tokens across HMR/restarts
    fetch("/api/csrf", { credentials: "same-origin", cache: "no-store" })
      .then((r) => r.json())
      .then((j) => setCsrf(String(j.token || "")))
      .catch(() => {});
  }, []);

  useEffect(() => {
    // Load categories for management section
    fetch("/api/admin/categories", { method: "GET", credentials: "same-origin" })
      .then((r) => r.json())
      .then((j) => {
        const list = Array.isArray(j.categories) ? j.categories : [];
        setCategories(list);
      })
      .catch(() => {});
  }, []);

  const canSubmit = useMemo(() => {
    return (
      Boolean(form.name.trim()) &&
      Boolean(form.category.trim()) &&
      Boolean(form.desc.trim()) &&
      Boolean(form.image.trim()) &&
      /^\d+(\.\d{1,2})?$/.test(form.priceDollars.trim())
    );
  }, [form]);

  async function refreshCsrf(): Promise<string> {
    try {
      const r = await fetch("/api/csrf", { credentials: "same-origin", cache: "no-store" });
      const j = await r.json();
      const token = String(j.token || "");
      setCsrf(token);
      return token;
    } catch {
      return "";
    }
  }

  async function onAdd(e: React.FormEvent) {
    e.preventDefault();
    const priceCents = Math.round(Number(form.priceDollars) * 100);
    try {
      let res = await fetch("/api/admin/menu", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-csrf-token": csrf },
        credentials: "same-origin",
        body: JSON.stringify({
          name: form.name,
          category: form.category,
          price: priceCents,
          desc: form.desc,
          image: form.image,
          csrf,
        }),
      });
      if (res.status === 403) {
        const fresh = await refreshCsrf();
        res = await fetch("/api/admin/menu", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-csrf-token": fresh || csrf },
          credentials: "same-origin",
          body: JSON.stringify({
            name: form.name,
            category: form.category,
            price: priceCents,
            desc: form.desc,
            image: form.image,
            csrf: fresh || csrf,
          }),
        });
      }
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Failed to add item");
      setItems((cur) => [...cur, j.item]);
      setForm({ name: "", category: "", priceDollars: "", desc: "", image: "" });
      showToast("Dish added", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error", "error");
    }
  }

  async function onDelete(id: string) {
    try {
      const encId = encodeURIComponent(id);
      let res = await fetch(`/api/admin/menu/${encId}?csrf=${encodeURIComponent(csrf)}`, {
        method: "DELETE",
        headers: { "x-csrf-token": csrf },
        credentials: "same-origin",
      });
      if (res.status === 403) {
        const fresh = await refreshCsrf();
        res = await fetch(`/api/admin/menu/${encId}?csrf=${encodeURIComponent(fresh || csrf)}`, {
          method: "DELETE",
          headers: { "x-csrf-token": fresh || csrf },
          credentials: "same-origin",
        });
      }
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.detail || j.error || "Failed to delete item");
      setItems((cur) => cur.filter((i) => i.id !== id));
      showToast("Dish deleted", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error", "error");
    }
  }

  async function addCategory(e: React.FormEvent) {
    e.preventDefault();
    try {
      let res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-csrf-token": csrf },
        credentials: "same-origin",
        body: JSON.stringify({ name: newCategory, csrf }),
      });
      if (res.status === 403) {
        const fresh = await refreshCsrf();
        res = await fetch("/api/admin/categories", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-csrf-token": fresh || csrf },
          credentials: "same-origin",
          body: JSON.stringify({ name: newCategory, csrf: fresh || csrf }),
        });
      }
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Failed to add category");
      setCategories((cur) => [...cur, j.category]);
      setNewCategory("");
      showToast("Category added", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error", "error");
    }
  }

  async function deleteCategory(id: string) {
    try {
      const encId = encodeURIComponent(id);
      let res = await fetch(`/api/admin/categories/${encId}?csrf=${encodeURIComponent(csrf)}`, {
        method: "DELETE",
        headers: { "x-csrf-token": csrf },
        credentials: "same-origin",
      });
      if (res.status === 403) {
        const fresh = await refreshCsrf();
        res = await fetch(`/api/admin/categories/${encId}?csrf=${encodeURIComponent(fresh || csrf)}`, {
          method: "DELETE",
          headers: { "x-csrf-token": fresh || csrf },
          credentials: "same-origin",
        });
      }
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.detail || j.error || "Failed to delete category");
      setCategories((cur) => cur.filter((c) => c.id !== id));
      showToast("Category deleted", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Error", "error");
    }
  }

  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-lg font-semibold mb-2">Add Dish</h2>
        <form onSubmit={onAdd} className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3" suppressHydrationWarning>
          <input
            className="rounded border px-2 py-1"
            placeholder="Name"
            autoComplete="off"
            suppressHydrationWarning
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="rounded border px-2 py-1"
            placeholder="Category"
            list="category-options"
            autoComplete="off"
            suppressHydrationWarning
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          />
          <datalist id="category-options">
            {categories.map((c) => (
              <option key={c.id} value={c.name} />
            ))}
          </datalist>
          <input
            className="rounded border px-2 py-1"
            placeholder="Price (e.g., 9.99)"
            inputMode="decimal"
            autoComplete="off"
            suppressHydrationWarning
            value={form.priceDollars}
            onChange={(e) => setForm({ ...form, priceDollars: e.target.value })}
          />
          <input
            className="rounded border px-2 py-1 sm:col-span-2 lg:col-span-3"
            placeholder="Description"
            autoComplete="off"
            suppressHydrationWarning
            value={form.desc}
            onChange={(e) => setForm({ ...form, desc: e.target.value })}
          />
          <input
            className="rounded border px-2 py-1 sm:col-span-2 lg:col-span-3"
            placeholder="Image URL or /images/..."
            autoComplete="off"
            suppressHydrationWarning
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
          <div className="sm:col-span-2 lg:col-span-3">
            <button
              className="rounded-md bg-[rgb(var(--color-primary))] px-4 py-2 text-white disabled:opacity-50"
              disabled={!csrf || !canSubmit}
              type="submit"
            >
              Add Dish
            </button>
          </div>
        </form>
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">Existing Dishes</h2>
        {items.length === 0 ? (
          <p className="text-sm text-zinc-600">No dishes yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b text-zinc-500">
                <tr>
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Category</th>
                  <th className="py-2 pr-4">Price</th>
                  <th className="py-2 pr-4">Image</th>
                  <th className="py-2 pr-0 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b last:border-0">
                    <td className="py-3 pr-4 align-top">{item.name}</td>
                    <td className="py-3 pr-4 align-top">{item.category}</td>
                    <td className="py-3 pr-4 align-top">${(item.price / 100).toFixed(2)}</td>
                    <td className="py-3 pr-4 align-top truncate max-w-[200px]">{item.image}</td>
                    <td className="py-3 pr-0 align-top text-right">
                      <button
                        className="rounded border px-2 py-1 text-sm"
                        onClick={() => onDelete(item.id)}
                        disabled={!csrf}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <h2 className="text-lg font-semibold mb-2">Categories</h2>
        <form onSubmit={addCategory} className="flex gap-2 mb-3" suppressHydrationWarning>
          <input
            className="rounded border px-2 py-1 flex-1"
            placeholder="New category name"
            autoComplete="off"
            suppressHydrationWarning
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <button
            className="rounded-md bg-[rgb(var(--color-primary))] px-4 py-2 text-white disabled:opacity-50"
            disabled={!csrf || !newCategory.trim()}
            type="submit"
          >
            Add Category
          </button>
        </form>
        {categories.length === 0 ? (
          <p className="text-sm text-zinc-600">No categories yet.</p>
        ) : (
          <ul className="space-y-2">
            {categories.map((c) => (
              <li key={c.id} className="flex items-center justify-between border rounded px-2 py-1">
                <span className="text-sm">{c.name}</span>
                <button
                  className="rounded border px-2 py-1 text-sm"
                  onClick={() => deleteCategory(c.id)}
                  disabled={!csrf}
                  title="Delete category"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      <ToastHost />
    </div>
  );
}


