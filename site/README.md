# Restaurant Template

A production-ready template for a simple restaurant ordering flow using Next.js App Router, Prisma, and Stripe. Includes a customer-facing menu/cart/checkout and a protected admin dashboard for order management.

## Features
- Menu browsing with category filters and modal item details
- Cart with local persistence and live item count
- Stripe Checkout integration and webhook handling
- Order storage with Prisma (SQLite dev / external DB prod)
- Admin dashboard: current and completed orders, status updates
- Security hardening: CSRF on admin login, basic rate limiting, sanitization

## Tech Stack
- Next.js 14 App Router, React 19, TypeScript 5, Tailwind CSS 4
- Prisma ORM, SQLite (dev)
- Stripe for payments
- Playwright for E2E testing

## Local Development
```bash
npm install
cp .env.example .env.local # fill variables
npm run prisma:migrate
npm run prisma:seed
npm run dev
```
Open http://localhost:3000.

## Environment Variables
- STRIPE_SECRET_KEY: Stripe secret key (sk_...)
- STRIPE_WEBHOOK_SECRET: Stripe webhook signing secret (whsec_...)
- SITE_URL: http(s) base URL without trailing slash (e.g. http://localhost:3000)
- DATABASE_URL: e.g. file:./prisma/dev.db for SQLite
- ADMIN_KEYS: Comma-separated `name:key` pairs (e.g. owner:abc123)
- AUTH_COOKIE_SECRET: Random string at least 32 characters

## Scripts
- dev: Start dev server
- build/start: Production build and run
- prisma:*: Prisma generate/migrate/seed helpers
- test:e2e*: Playwright E2E (headed/ui variants available)
- analyze: Build with bundle analyzer enabled
- vercel-build: Build for Vercel with Prisma migrate deploy
- postinstall: Generate Prisma client

## Deployment
See DEPLOYMENT.md for full instructions (Vercel config, secrets, DB migrations, Stripe webhook).

## Configuration
- `data/restaurant.config.json`: Site branding, contact, hours
- `data/menu.json`: Menu items (prices in cents)
- Update theme colors via CSS variables injected in `app/layout.tsx`

## Clone for a new restaurant
1. Fork or clone this repository
2. Update `data/restaurant.config.json` (name, colors, contact, hours)
3. Replace images in `public/images` and favicon if needed
4. Update `data/menu.json` with your dishes (prices in cents)
5. Set environment variables (see above)
6. Deploy using the steps in `DEPLOYMENT.md`
