import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { ensureCsrfCookie } from "@/lib/csrf";
import AdminTabs from "@/components/AdminTabs";
import AdminLogout from "@/components/AdminLogout";

export default async function AdminProtectedLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  await ensureCsrfCookie();

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-sm text-zinc-600">Welcome, {session.name}</p>
        </div>
        <AdminLogout />
      </header>
      <AdminTabs />
      <main className="mt-6">{children}</main>
    </div>
  );
}


