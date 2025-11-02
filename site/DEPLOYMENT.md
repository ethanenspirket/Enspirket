# Deployment Guide

## Prerequisites
- Vercel account and CLI (optional)
- Stripe account (test mode is fine)
- Database: SQLite in dev; for production use Turso/Neon/PlanetScale or Vercel Postgres

## Required environment variables
Set these in Vercel Project Settings → Environment Variables (use the exact names):
- STRIPE_SECRET_KEY: Stripe secret starting with `sk_`
- STRIPE_WEBHOOK_SECRET: Webhook signing secret starting with `whsec_`
- SITE_URL: Public base URL without trailing slash (e.g. https://your-domain.com)
- DATABASE_URL: Connection string for production DB
- ADMIN_KEYS: Comma-separated `name:key` pairs (e.g. `owner:abc123,manager:def456`)
- AUTH_COOKIE_SECRET: Random string ≥32 characters

## Local production test
```bash
npm run build
npm start
```

## Vercel configuration
- `vercel.json` includes:
  - buildCommand: `prisma generate && next build`
  - regions: ["sfo1"]
  - env references (secrets set in Vercel)
- `.vercelignore` excludes large/dev-only files
- package.json scripts:
  - `vercel-build`: `prisma generate && prisma migrate deploy && next build`
  - `postinstall`: `prisma generate`

## Deployment steps
1. Connect the GitHub repository to Vercel
2. Create a new Vercel project and select this app directory
3. Set all required environment variables (see above)
4. Provision your production database and set `DATABASE_URL`
5. Add Stripe webhook endpoint and set `STRIPE_WEBHOOK_SECRET`
6. Deploy (preview), verify build and basic pages
7. Add custom domain, set `SITE_URL`, and redeploy
8. Promote to production and run post-deployment verification

## Database migrations
- For preview/production, Vercel runs `vercel-build` which will execute `prisma migrate deploy`.
- To run manually:
```bash
npx prisma migrate deploy
```

## Stripe webhook
1. In Stripe Dashboard, add an endpoint: `https://YOUR_DOMAIN/api/stripe/webhook`
2. Select `checkout.session.completed`
3. Copy the signing secret into `STRIPE_WEBHOOK_SECRET`
4. For local testing:
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## Domains and SITE_URL
- After adding a custom domain in Vercel, set `SITE_URL` to the final https URL (no trailing slash).

## Post-deployment verification
- Open `/` and `/menu`
- Create a test cart and start checkout
- Complete a test payment (4242 4242 4242 4242) and verify `/receipt` loads
- Log in to `/admin` with a configured admin key and verify orders

## Deployment checklist
- [ ] Set all environment variables in Vercel
- [ ] Configure production database (e.g., Turso) and update `DATABASE_URL`
- [ ] Run migrations (`prisma migrate deploy`)
- [ ] Set up Stripe webhook endpoint in Dashboard
- [ ] Test Stripe webhook with test events
- [ ] Add custom domain (if applicable)
- [ ] Verify SSL certificate
- [ ] Test checkout flow end-to-end
- [ ] Test admin login and functionality
- [ ] Verify receipt page loads
- [ ] Check error tracking (optional)
- [ ] Monitor initial orders

## Troubleshooting
- Check Vercel build logs for Prisma schema issues
- Ensure all env vars are set and spelled correctly
- Verify webhook secret matches the environment
- For DB issues, run `npx prisma studio` locally to inspect data


