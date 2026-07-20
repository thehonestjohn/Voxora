# VOXORA — Yachting Wear

A modern Next.js 15 (App Router, React 19, TypeScript, Tailwind CSS) storefront
for **VOXORA** — "Just add sunshine."

Rebuilt from a static HTML/jQuery template into a current, 2026-standard
Next.js app: server components by default, async route params, typed data,
`next/image` optimization, `next/font`, a generated sitemap/robots file, and
a small client-side cart with `localStorage` persistence.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/
    page.tsx              Home
    shop/                 Product listing + colorway filter
    product/[slug]/       Product detail (static params + async metadata)
    about/                 Brand story
    contact/               Contact form
    cart/                 Full cart / checkout summary
    sitemap.ts, robots.ts  SEO routes
  components/              Header, Footer, CartDrawer, ProductCard, etc.
  context/CartContext.tsx  Cart state (Context + localStorage)
  data/products.ts         Product catalog
  types/product.ts         Shared types
public/images/              Product photography
```

## Design tokens

- **Colors**: deep water navy (`#0E2A3B`), sail teal (`#2E9C93`), rope gold
  (`#C89B4A`), shore sand (`#F6F1E6`), sunset coral (`#FF8F6B`).
- **Type**: Fraunces (display/italic), Work Sans (body), Space Mono
  (captions, prices, coordinates).
- **Signature element**: the "porthole" product card — a gold-ringed frame
  around each product photo — and a horizon wave divider between sections.

## Notes

- This is a front-end demo: checkout does not process real payment, and the
  contact/newsletter forms simulate a submission client-side. Wire them up to
  your provider of choice (Stripe, Resend, etc.) before going live.
- Replace `https://VOXORA.example.com` in `layout.tsx`, `sitemap.ts`, and
  `robots.ts` with your real production domain.
