# Customization Guide

## Restaurant config (`data/restaurant.config.json`)
- `name`, `tagline`: Branding text
- `theme`: `{ primary, accent, background }` hex colors
- `logo`, `heroImage`: Paths in `/public/images`
- `contact`: `{ phone, email, address, mapEmbed }`
- `hours`: Daily opening hours
- `menuPreviewIds`: Array of menu item IDs for homepage preview

## Menu items (`data/menu.json`)
- Each item: `{ id, category, name, price, desc, image }`
- `price`: cents (integer). Example: `$12.99` → `1299`
- `image`: path to asset in `/public/images`

## Images
- Replace assets in `/public/images`
- Use SVG/WebP where possible
- Update references in config/menu files

## Theming
- Colors are injected as CSS variables in `app/layout.tsx`:
  - `--color-primary`, `--color-accent`, `--color-bg`
- Example usage in components: `bg-[rgb(var(--color-primary))]`

## Layout components
- `components/Header.tsx` and `components/Footer.tsx` read from config
- Update navigation, links, or layout as needed

## Adding categories
- Add new `category` values in `menu.json`
- They will automatically appear as filter chips on the Menu page

## Favicon
- Replace `app/favicon.ico` and (optionally) `public/favicon.ico`



## Email templates (optional / future)
- This starter does not send emails by default, but you can add order confirmations using your preferred provider (e.g., Resend, SMTP, SendGrid).
- Suggested structure:
  - Create `emails/` with template components (React email or Handlebars/EJS if you prefer server-side rendering).
  - Add a mailer utility under `lib/email/` (e.g., `lib/email/resend.ts`).
  - Add environment variables (provider API keys, from address) to `.env.local` and document them in `.env.example`.
- Customizing templates:
  - Keep brand colors inlined or reference CSS variables supported by your tooling.
  - Include order summary: items, quantities, line totals, subtotal, tax, total, order ID.
  - Include support contact and links back to the receipt page.
- Security and reliability tips:
  - Sign webhooks from your email provider if you consume them.
  - Avoid leaking PII in subject lines or logs.

## Analytics tracking
- To add privacy-friendly analytics (e.g., Plausible) or GA4:
  1. Add the snippet in `app/layout.tsx` within the `<head>` or after `<body>` depending on provider guidance.
  2. Gate loading behind an environment flag (e.g., `NEXT_PUBLIC_ANALYTICS_ENABLED=true`).
  3. Use `process.env.NEXT_PUBLIC_...` variables so code runs safely in the browser.
- Example (Plausible):
  - Add to `<head>`
    - `<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>`
  - Replace `yourdomain.com` with your production domain.
- Example (GA4):
  - Add the standard `gtag` snippet with your measurement ID `G-XXXXXXX`.
- Events:
  - Consider events for: `add_to_cart`, `checkout_start`, `purchase`.
  - Keep customer PII out of event payloads.
  - For server-confirmed purchases, prefer deriving metrics from orders in the database to avoid double-counting.
