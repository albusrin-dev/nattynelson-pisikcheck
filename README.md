# Fitness Ecommerce — Next.js Export

Production-ready Next.js 14 (App Router) MVP. Config-driven, EmailJS notifications,
Google Sheets order storage, PHP currency, single-product checkout.

## Quick start

```bash
cp .env.local.example .env.local   # values already filled below if you used the provided ones
npm install
npm run dev
```

Open http://localhost:3000

## Env vars (`.env.local`)

```
GOOGLE_SCRIPT_URL=...
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_CUSTOMER=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_OWNER=...
NEXT_PUBLIC_OWNER_EMAIL=...
```

`GOOGLE_SCRIPT_URL` is server-only (used by `/api/order` route).
EmailJS keys are public (used from the browser).

## Architecture

- `src/config/site.ts` — brand, hero, products, shipping (single source of truth)
- `src/lib/pricing.ts` — pricing engine for apparel / supplement / simple
- `src/lib/currency.ts` — PHP `Intl.NumberFormat`
- `src/lib/address.ts` — PH address formatter
- `src/lib/validation.ts` — zod schemas
- `src/lib/email.ts` — EmailJS owner + customer sends
- `src/lib/storage.ts` — sessionStorage cart/order helpers
- `src/app/api/order/route.ts` — server route → Google Sheets webhook
- `src/app/page.tsx` — landing (hero + products + CTA)
- `src/app/checkout/page.tsx` — single-product checkout
- `src/app/success/page.tsx` — confirmation

## Product types

- `apparel` — sizes S/M/L/XL, fixed price
- `supplement` — grams 250/500/1000, `pricePerGram * grams * qty`
- `simple` — quantity only, fixed price

Add products by appending to `siteConfig.products` in `src/config/site.ts`.

## Order flow

1. Landing → user clicks **Buy Now** on a product
2. `/checkout?productId=...` — variant + qty + PH address form
3. Submit → POST `/api/order` (Sheets webhook) → EmailJS (owner + customer) → redirect `/success`
4. Order summary persisted via `sessionStorage`
