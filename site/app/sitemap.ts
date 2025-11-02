import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = env.SITE_URL;
  const now = new Date().toISOString();
  return [
    { url: `${base}/`, lastModified: now },
    { url: `${base}/menu`, lastModified: now },
  ];
}


