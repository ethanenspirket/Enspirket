# Operations Runbook

## Objective
Actionable steps for common operational issues.

## 1) Stripe webhook failing (400 signature)
- Verify `STRIPE_WEBHOOK_SECRET` in Vercel matches the endpoint shown in Stripe dashboard.
- Check route: `app/api/stripe/webhook/route.ts` uses raw body and verification.
- Re-send event from Stripe dashboard for a recent checkout session.

## 2) Orders not updating to PAID
- Check Vercel logs for webhook route errors.
- Confirm webhook endpoint is configured and not paused.
- Manually look up the order by ID in Prisma Studio: `npx prisma studio`.

## 3) Checkout errors
- Verify required env vars via `lib/env.ts`.
- Inspect rate limiting responses (429) and adjust `lib/middleware/rateLimit.ts` if needed.

## 4) Database connection problems
- Confirm `DATABASE_URL` connectivity from the deployment region.
- Review provider status page and failover plan.

## 5) Admin login failing
- Confirm `ADMIN_KEYS` format `name:key,name:key` with no whitespace.
- Rotate `AUTH_COOKIE_SECRET` if tokens fail verification.

## 6) Hotfix / rollback
- Revert to last known good commit and redeploy.
- If schema changes caused issues, restore from backup, then redeploy.

## 7) Emergency maintenance mode
- Temporarily disable checkout by checking a flag in the checkout route (feature toggle pattern).
- Display a banner on the site indicating maintenance.

## Contacts and dashboards
- Stripe Dashboard: monitor payments and webhooks.
- Hosting logs: inspect API errors and slow requests.


