# Troubleshooting

## Stripe webhook not working
- Confirm endpoint URL is correct: `/api/stripe/webhook`
- Verify `STRIPE_WEBHOOK_SECRET` matches the one shown in Stripe
- Use Stripe CLI to forward events locally

## Orders not updating status
- Check admin session and permissions
- Verify the order exists before updating
- Inspect server logs for Prisma errors

## Images not loading
- Confirm paths in `data/menu.json` point to `/public/images`
- Ensure images exist and are accessible

## Admin login failing
- Verify `ADMIN_KEYS` format `name:key`
- Check CSRF token fetch from `/api/csrf`
- Inspect cookie settings in the browser

## Database connection issues
- Ensure `DATABASE_URL` is set and reachable
- Run `prisma migrate deploy` on production

## Environment variable problems
- Check spelling/case in Vercel
- Confirm `SITE_URL` has no trailing slash

## Build failures
- Run `npm run build` locally to reproduce
- Check TypeScript errors and Prisma schema

## Runtime errors
- Use the custom error page and console logs
- Verify API routes return expected shapes


