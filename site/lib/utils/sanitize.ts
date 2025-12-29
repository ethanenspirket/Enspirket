export function sanitizeString(input: string | null | undefined): string {
  const s = typeof input === "string" ? input : "";
  return s.replace(/<[^>]*>/g, "").trim();
}

export function sanitizeEmail(input: string | null | undefined): string | null {
  const s = typeof input === "string" ? input : "";
  const email = s.trim().toLowerCase();
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email) ? email : null;
}

export function sanitizeId(input: string | null | undefined): string | null {
  if (input == null) return null;
  const v = String(input).trim();
  if (!v) return null;
  // Disallow path separators and control characters; allow most printable chars
  if (/[\\\/\r\n\t]/.test(v)) return null;
  return v;
}


