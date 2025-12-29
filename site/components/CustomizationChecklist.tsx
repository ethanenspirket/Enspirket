export default function CustomizationChecklist() {
  const preview = process.env.NEXT_PUBLIC_PREVIEW_MODE === "true";
  if (!preview) return null;
  return (
    <section className="max-w-5xl mx-auto px-4 py-6">
      <div className="rounded-lg border-2 border-yellow-400 bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 shadow-md">
        <h2 className="text-xl font-bold text-yellow-900 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Customization Checklist
        </h2>
        <ul className="space-y-2 text-sm text-yellow-900">
          <li className="flex items-start gap-2">
            <span className="text-yellow-600 mt-0.5">•</span>
            <span>Update brand colors in <code className="px-1.5 py-0.5 bg-yellow-200 rounded text-xs font-mono">data/restaurant.config.json</code></span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-600 mt-0.5">•</span>
            <span>Replace logo and hero image paths in <code className="px-1.5 py-0.5 bg-yellow-200 rounded text-xs font-mono">data/restaurant.config.json</code></span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-600 mt-0.5">•</span>
            <span>Confirm contact info and hours in <code className="px-1.5 py-0.5 bg-yellow-200 rounded text-xs font-mono">data/restaurant.config.json</code></span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-600 mt-0.5">•</span>
            <span>Adjust Home <code className="px-1.5 py-0.5 bg-yellow-200 rounded text-xs font-mono">menuPreviewIds</code> for the preview grid</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-600 mt-0.5">•</span>
            <span>Set <code className="px-1.5 py-0.5 bg-yellow-200 rounded text-xs font-mono">NEXT_PUBLIC_SITE_ORIGIN</code> for correct metadata URLs</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-600 mt-0.5">•</span>
            <span>Disable preview by removing <code className="px-1.5 py-0.5 bg-yellow-200 rounded text-xs font-mono">NEXT_PUBLIC_PREVIEW_MODE=true</code></span>
          </li>
        </ul>
      </div>
    </section>
  );
}


