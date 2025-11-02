# Architecture

## Project structure overview
- `app/`: Next.js App Router routes (public and admin), API routes
- `components/`: Client UI components
- `lib/`: Server/client utilities (auth, config, env, prisma, stripe, hooks)
- `data/`: Static configuration and menu data
- `prisma/`: Prisma schema, migrations, seed
- `public/`: Static assets (images, favicon)
- `tests/`: Playwright E2E tests and helpers

## Data flow
- Public flow: `Menu → DishModal → useCart (localStorage) → Cart → /api/checkout → Stripe → /receipt → /api/orders/[id]`
- Admin flow: `/admin/login → cookie session (JWT) → /admin/current|completed → /api/admin/status`
- Payments: `/api/checkout` creates Stripe session and Order; webhook `/api/stripe/webhook` marks payment `PAID`

## Authentication system
- Admin-only: cookie `adm_sess` holds a signed JWT with `{name, role}`
- Keys are provided via `ADMIN_KEYS` and validated server-side
- CSRF token endpoint `/api/csrf` issues a cookie; login verifies token
- Rate limiting on sensitive endpoints

## Payment flow
1. Client posts cart to `/api/checkout`
2. Order created in DB (PENDING/PENDING), Stripe session created
3. Customer pays on Stripe; webhook updates `paymentStatus` to `PAID`
4. Receipt page fetches order by ID and displays details

## Order lifecycle
- `status`: PENDING → PREPARING → COMPLETED (via admin)
- `paymentStatus`: PENDING → PAID (via webhook) or FAILED

## State management
- Cart state via `useCart` (localStorage), derived totals in hook
- Toast notifications via `useToast`

## API endpoints
- `POST /api/checkout` — create order and Stripe checkout session
- `POST /api/stripe/webhook` — verify event and mark paid
- `GET /api/orders/:id` — return order with items
- `POST /api/admin/login` — CSRF + credentials, set session
- `POST /api/admin/logout` — clear session
- `POST /api/admin/status` — update order status (auth required)

## Database schema
- Order(id, createdAt, updatedAt, status, paymentStatus, stripeSessionId, stripePaymentId, currency, subtotal, tax, total, customerName, customerEmail)
- OrderItem(id, orderId, name, unitPrice, quantity, imageUrl)
- Indexes on `Order.status` and `Order.createdAt`

## Configuration system
- `data/restaurant.config.json`: name, tagline, theme, contact, hours, hero, previews
- `data/menu.json`: array of menu items (prices in cents)


