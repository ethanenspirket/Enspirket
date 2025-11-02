export const revalidate = false;

import ReceiptPage from "@/components/ReceiptPage";
import { Suspense } from "react";
import type { Metadata } from "next";

export default function ReceiptRoute() {
  return (
    <Suspense fallback={<div className="max-w-2xl mx-auto px-4 py-16 text-center">Loading…</div>}>
      <ReceiptPage />
    </Suspense>
  );
}

export const metadata: Metadata = {
  title: "Order Receipt",
  robots: {
    index: false,
    follow: false,
  },
};


