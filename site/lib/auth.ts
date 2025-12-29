import { SignJWT, jwtVerify, JWTPayload } from "jose";
import { cookies } from "next/headers";
import { env } from "@/lib/env";

export type Role = "owner" | "manager" | "kitchen";
export type Session = { name: string; role: Role };

export const COOKIE_NAME = "adm_sess";

function getSecret(): Uint8Array {
  return new TextEncoder().encode(env.AUTH_COOKIE_SECRET);
}

export function parseAdminKeys(): Record<string, string> {
  const map: Record<string, string> = {};
  const parts = env.ADMIN_KEYS.split(",");
  for (const part of parts) {
    const [name, key] = part.split(":");
    if (!name || !key) continue;
    map[name.trim()] = key.trim();
  }
  return map;
}

export function validateAdminKey(name: string, key: string): boolean {
  const keys = parseAdminKeys();
  return keys[name] === key;
}

function roleForName(name: string): Role {
  if (name.toLowerCase().includes("kitchen")) return "kitchen";
  return "manager";
}

export async function createSession(name: string): Promise<void> {
  const role = roleForName(name);
  const token = await new SignJWT({ name, role } satisfies Session as JWTPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());

  const jar = await cookies();
  jar.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function getSession(): Promise<Session | null> {
  try {
    const jar = await cookies();
    const value = jar.get(COOKIE_NAME)?.value;
    if (!value) return null;
    const { payload } = await jwtVerify(value, getSecret());
    const name = typeof payload.name === "string" ? payload.name : null;
    const role = typeof payload.role === "string" ? (payload.role as Role) : null;
    if (!name || !role) return null;
    return { name, role };
  } catch {
    return null;
  }
}

export async function destroySession(): Promise<void> {
  const jar = await cookies();
  jar.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}


