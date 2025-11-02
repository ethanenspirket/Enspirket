export function sanitizeString(input: string): string {
  return input.replace(/<[^>]*>/g, "").trim();
}

export function sanitizeEmail(input: string): string | null {
  const email = input.trim().toLowerCase();
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email) ? email : null;
}

export function sanitizeId(input: string): string | null {
  const v = input.trim();
  return /^[A-Za-z0-9\-]+$/.test(v) ? v : null;
}


