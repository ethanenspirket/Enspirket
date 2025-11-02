import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[rgb(var(--color-accent))] text-white">404</div>
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-sm text-zinc-600">We couldn't find what you're looking for.</p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <Link href="/" className="btn-primary">Home</Link>
        <Link href="/menu" className="btn-primary">Menu</Link>
      </div>
    </div>
  );
}


