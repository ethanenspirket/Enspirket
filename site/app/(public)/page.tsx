import Image from "next/image";
import Link from "next/link";
import { loadConfig } from "@/lib/config";
import type { Metadata } from "next";
import { loadMenu, listCategories } from "@/lib/menu";

export const revalidate = false;

export default function HomePage() {
  const config = loadConfig();
  const items = loadMenu();
  const categories = listCategories(items);
  const previewItems = items.filter((i) => config.menuPreviewIds.includes(i.id));

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[320px] w-full overflow-hidden">
        <Image
          src={config.heroImage}
          alt={config.name}
          fill
          priority
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTAwJScgaGVpZ2h0PScxMDAlJyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnPjxyZWN0IHdpZHRoPScxMDAlJyBoZWlnaHQ9JzEwMCUnIGZpbGw9JyNlZWVlZWUnIC8+PC9zdmc+"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="mx-auto mb-4 h-16 w-16 relative">
              <Image src={config.logo} alt="Logo" fill className="object-contain" />
            </div>
            <h1 className="text-3xl font-bold">{config.name}</h1>
            <p className="mt-1 text-sm opacity-90">{config.tagline}</p>
            <Link
              href="/menu"
              className="mt-4 inline-block rounded-md bg-[rgb(var(--color-primary))] px-4 py-2 text-white hover:opacity-90"
            >
              Order Now
            </Link>
          </div>
        </div>
      </section>

      {/* Three-Column Grid */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Column 1 - About */}
          <div>
            <h2 className="text-xl font-semibold mb-2">About</h2>
            <p className="text-sm text-zinc-700">
              Welcome to {config.name}. We serve fresh, flavorful dishes prepared with care. Stop by for
              a quick bite or a leisurely meal with friends and family.
            </p>
          </div>

          {/* Column 2 - Hours & Location */}
          <div>
            <h2 className="text-xl font-semibold mb-2">Hours & Location</h2>
            <ul className="text-sm text-zinc-700 space-y-1">
              <li>
                <span className="font-medium">Mon–Fri:</span> {config.hours.monFri}
              </li>
              <li>
                <span className="font-medium">Sat:</span> {config.hours.sat}
              </li>
              <li>
                <span className="font-medium">Sun:</span> {config.hours.sun}
              </li>
            </ul>
            <p className="mt-3 text-sm text-zinc-700">{config.contact.address}</p>
          </div>

          {/* Column 3 - Menu Preview */}
          <div>
            <h2 className="text-xl font-semibold mb-2">Menu Preview</h2>
            <div className="grid grid-cols-3 gap-2">
              {previewItems.map((item) => (
                <div key={item.id} className="overflow-hidden rounded-md border">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={120}
                    height={120}
                    placeholder="blur"
                    blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTAwJScgaGVpZ2h0PScxMDAlJyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnPjxyZWN0IHdpZHRoPScxMDAlJyBoZWlnaHQ9JzEwMCUnIGZpbGw9JyNlZWVlZWUnIC8+PC9zdmc+"
                    className="h-20 w-full object-cover"
                  />
                </div>
              ))}
            </div>
            <Link
              href="/menu"
              className="mt-3 inline-block text-sm text-[rgb(var(--color-primary))] underline"
            >
              View full menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Home",
};


