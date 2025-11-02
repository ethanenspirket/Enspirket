# Video Walkthrough Script

Estimated total: ~20 minutes

## 1) Project overview (2 minutes)
- Introduce the stack: Next.js App Router, Prisma (SQLite/Turso), Stripe, Tailwind.
- High-level features: Menu browsing, Cart, Checkout, Receipt, Admin dashboard.
- Directory tour: `app/`, `components/`, `lib/`, `prisma/`, `data/`, `docs/`.

## 2) Local setup (5 minutes)
- Prereqs: Node LTS, npm, Stripe test keys.
- Copy `.env.example` → `.env.local` and fill required values.
- Commands:
  - `npm install`
  - `npx prisma generate`
  - `npx prisma migrate dev --name init`
  - `npm run dev`
- Optional: `npm run prisma:seed` to load sample orders.

## 3) Customization guide (5 minutes)
- Config: `data/restaurant.config.json` (branding, colors, images, contact, hours).
- Menu: `data/menu.json` (items in cents, categories, images).
- Theming via CSS variables in `app/layout.tsx`.
- Swapping images in `public/images`.
- Optional: Email templates and analytics (where to plug in, env flags).

## 4) Deployment (5 minutes)
- Overview: `vercel.json`, `DEPLOYMENT.md`, `README.md`.
- Migrations: `prisma migrate deploy` in build.
- Stripe webhooks configuration.
- Environment variables on Vercel.

## 5) Admin usage (3 minutes)
- Login flow at `/admin/login` using `ADMIN_KEYS`.
- Current orders vs Completed orders tabs.
- Status transitions: PENDING → PREPARING → COMPLETED.

## Closing (30 seconds)
- Point to docs: Architecture, API, Troubleshooting.
- Mention future roadmap and how to contribute (issue templates).


