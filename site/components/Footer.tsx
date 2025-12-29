import type { SiteConfig } from "@/lib/types";

export default function Footer({ cfg }: { cfg: SiteConfig }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-12 bg-gradient-to-r from-[rgb(var(--color-primary))]/5 to-[rgb(var(--color-accent))]/5">
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        <div>
          <h3 className="font-semibold mb-2 text-[rgb(var(--color-primary))]">{cfg.name}</h3>
          <p className="text-gray-700">{cfg.contact.address}</p>
          <p className="text-gray-700">{cfg.contact.phone}</p>
          <p className="text-gray-700">{cfg.contact.email}</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2 text-[rgb(var(--color-primary))]">Hours</h3>
          <p className="text-gray-700">Mon–Fri: {cfg.hours.monFri}</p>
          <p className="text-gray-700">Sat: {cfg.hours.sat}</p>
          <p className="text-gray-700">Sun: {cfg.hours.sun}</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2 text-[rgb(var(--color-primary))]">Follow Us</h3>
          <p className="text-gray-700">Instagram • Facebook • X</p>
        </div>
      </div>
      <div className="text-center text-xs text-gray-600 pb-6">© {year} {cfg.name}. All rights reserved.</div>
    </footer>
  );
}


