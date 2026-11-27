# RoJha Solutions — Landing Page

Animated one-page site for **RoJha Solutions**: websites, Android & iOS apps on demand, and website fixes.

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Motion (Framer Motion) · TypeScript

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Edit content

- Phone / WhatsApp numbers: `src/lib/contact.ts`
- Services & fixes list: `src/components/Services.tsx`
- Hero rotating words: `src/components/Hero.tsx`
- Logo: `src/components/Logo.tsx` (favicon: `src/app/icon.svg`)

## Deploy

Import this repo at [vercel.com/new](https://vercel.com/new) — no config needed. Every push to `main` redeploys.
