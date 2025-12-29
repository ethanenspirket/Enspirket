import { PrismaClient } from "@prisma/client";
import path from "node:path";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

// Normalize SQLite file URL in development to avoid relative-path resolution issues
if (process.env.NODE_ENV !== "production") {
  const url = process.env.DATABASE_URL;
  if (url && url.startsWith("file:./")) {
    const rel = url.slice("file:".length);
    const abs = path.resolve(process.cwd(), rel);
    process.env.DATABASE_URL = `file:${abs}`;
  }
}

const log: ("query" | "info" | "warn" | "error")[] = process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"];
export const prisma: PrismaClient = (global.prisma as PrismaClient | undefined) ?? new PrismaClient({ log });

if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}


