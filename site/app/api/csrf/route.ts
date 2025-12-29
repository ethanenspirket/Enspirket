import { NextResponse } from "next/server";
import { ensureCsrfCookie } from "@/lib/csrf";

export async function GET() {
  const token = await ensureCsrfCookie();
  const res = NextResponse.json({ token });
  return res;
}


