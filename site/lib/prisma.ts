import { PrismaClient } from "@prisma/client";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

const log: ("query" | "info" | "warn" | "error")[] = process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"];
export const prisma: PrismaClient = (global.prisma as PrismaClient | undefined) ?? new PrismaClient({ log });

if (process.env.NODE_ENV !== "production") {
  global.prisma = prisma;
}


