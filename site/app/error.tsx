"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // eslint-disable-next-line no-console
    console.error("App error:", error);
  }, [error]);

  return (
    <div className="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="mt-2 text-sm text-zinc-600">Please try again, or go back home.</p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <button onClick={() => reset()} className="btn-primary">Try Again</button>
        <Link href="/" className="btn-primary">Go Home</Link>
      </div>
      {error?.digest ? <p className="mt-3 text-xs text-zinc-400">Error ID: {error.digest}</p> : null}
    </div>
  );
}


