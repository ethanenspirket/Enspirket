import "server-only";
import fs from "fs";
import path from "path";
import { SiteConfig } from "@/lib/types";

export const runtime = "nodejs";

export function loadConfig(customFilePath?: string): SiteConfig {
  const defaultPath = path.join(process.cwd(), "data", "restaurant.config.json");
  const filePath = customFilePath ?? defaultPath;

  if (!fs.existsSync(filePath)) {
    throw new Error(`Config file not found at ${filePath}`);
  }

  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return parsed as SiteConfig;
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`Failed to load config: ${message}`);
  }
}


