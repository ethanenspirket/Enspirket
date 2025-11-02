# Video Walkthrough Script (Draft)

## 1) Project Overview (2 min)
- What this template includes (public menu/cart/checkout + admin)
- Tech stack: Next.js App Router, Prisma, Stripe, Tailwind

## 2) Local Setup (5 min)
- Clone repo and install deps
- Copy `.env.example` to `.env.local` and fill values
- Run `npm run prisma:migrate` and `npm run prisma:seed`
- Start dev server `npm run dev`

## 3) Customization (5 min)
- Update `data/restaurant.config.json` (branding, hours, contact)
- Update `data/menu.json` (items, prices in cents, images)
- Replace images in `public/images`

## 4) Deployment (5 min)
- Vercel setup highlights and env variables
- `vercel-build` script and migrations
- Stripe webhook configuration

## 5) Admin Usage (3 min)
- Login via `/admin/login` with ADMIN_KEYS
- Review current and completed orders
- Update order status from PENDING → PREPARING → COMPLETED


