import fs from "fs";
import path from "path";
import { MenuItem } from "@/lib/types";

export function loadMenu(customFilePath?: string): MenuItem[] {
  const defaultPath = path.join(process.cwd(), "data", "menu.json");
  const filePath = customFilePath ?? defaultPath;

  if (!fs.existsSync(filePath)) {
    throw new Error(`Menu file not found at ${filePath}`);
  }

  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return parsed as MenuItem[];
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(`Failed to load menu: ${message}`);
  }
}

export function listCategories(items?: MenuItem[], customFilePath?: string): string[] {
  const data = items ?? loadMenu(customFilePath);
  const set = new Set<string>();
  for (const item of data) {
    set.add(item.category);
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}


