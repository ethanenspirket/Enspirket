import { NextResponse } from "next/server";

const CSRF_COOKIE = "csrf_token";

function generateToken(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export async function GET() {
  const token = generateToken();
  const res = NextResponse.json({ token });
  res.cookies.set(CSRF_COOKIE, token, { httpOnly: true, sameSite: "lax", path: "/" });
  return res;
}


