import Link from "next/link";

export default function PreviewBanner() {
  const enabled = process.env.NEXT_PUBLIC_PREVIEW_MODE === "true";
  if (!enabled) return null;
  return (
    <div className="w-full bg-yellow-500 text-black text-sm">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
        <span className="font-medium">Preview Mode</span>
        <div className="flex items-center gap-3">
          <span>Update branding and content before launch.</span>
          <Link href="/admin/login" className="underline font-semibold">
            Customize
          </Link>
        </div>
      </div>
    </div>
  );
}


