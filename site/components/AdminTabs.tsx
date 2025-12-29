"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function cx(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export default function AdminTabs() {
  const pathname = usePathname();
  const isCurrent = (p: string) => pathname?.startsWith(p);
  return (
    <nav className="flex gap-2 border-b pb-2 text-sm">
      <Link
        href="/admin/current"
        className={cx(
          "rounded px-3 py-1",
          isCurrent("/admin/current") && "bg-black text-white"
        )}
      >
        Current Orders
      </Link>
      <Link
        href="/admin/completed"
        className={cx(
          "rounded px-3 py-1",
          isCurrent("/admin/completed") && "bg-black text-white"
        )}
      >
        Completed Orders
      </Link>
      <Link
        href="/admin/menu"
        className={cx(
          "rounded px-3 py-1",
          isCurrent("/admin/menu") && "bg-black text-white"
        )}
      >
        Menu
      </Link>
    </nav>
  );
}


