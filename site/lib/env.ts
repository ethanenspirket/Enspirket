import { z } from "zod";

const EnvSchema = z.object({
  STRIPE_SECRET_KEY: z.string().startsWith("sk_").nonempty(),
  STRIPE_WEBHOOK_SECRET: z.string().startsWith("whsec_").nonempty(),
  SITE_URL: z
    .string()
    .url()
    .refine((v) => !v.endsWith("/"), { message: "SITE_URL must not end with a trailing slash" }),
  DATABASE_URL: z.string().nonempty(),
  ADMIN_KEYS: z.string().nonempty(),
  AUTH_COOKIE_SECRET: z.string().min(32),
}).superRefine((envObj, ctx) => {
  // Validate ADMIN_KEYS format: name:key pairs comma-separated, no duplicates, no empty parts
  const pairs = envObj.ADMIN_KEYS.split(",").map((s) => s.trim()).filter(Boolean);
  const seenNames = new Set<string>();
  for (const pair of pairs) {
    const [name, key] = pair.split(":");
    if (!name || !key) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["ADMIN_KEYS"],
        message: `Invalid ADMIN_KEYS entry "${pair}" - expected name:key`,
      });
      continue;
    }
    if (seenNames.has(name)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["ADMIN_KEYS"],
        message: `Duplicate admin name "${name}" in ADMIN_KEYS`,
      });
    }
    seenNames.add(name);
  }
});

export type Env = z.infer<typeof EnvSchema>;

export const env: Env = (() => {
  const parsed = EnvSchema.safeParse(process.env);
  if (!parsed.success) {
    const message = parsed.error.issues.map((e) => `${e.path.join(".")}: ${e.message}`).join("; ");
    throw new Error(`Invalid environment variables: ${message}`);
  }
  return parsed.data;
})();

export function validateAdminKeysFormat(): void {
  // No-op if schema already passed; this is an explicit helper for callers/tests
  // Accessing env will trigger the schema validation and throw on errors
  void env.ADMIN_KEYS;
}


