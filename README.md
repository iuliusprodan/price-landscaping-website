# Price Landscaping — one-page website

Standalone Next.js site for a landscaping business. Static export, ready for Vercel or any static host.

**Live demo:** https://price-landscaping.vercel.app

## Stack

- Next.js 15 (App Router)
- React 19
- Tailwind CSS 3
- `output: "export"` — builds to static HTML in `out/`

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm install
npm run build
```

Static files are written to `out/`.

## Deploy on Vercel

1. Import this repo at [vercel.com/new](https://vercel.com/new).
2. Build command: `npm run build` (static export to `out/`).
3. Deploy.

No environment variables are required for the public marketing site.

## Project layout

- `app/` — page, layout, global styles
- `components/` — UI sections
- `data/` — site copy and metadata
- `public/assets/` — images and OG image

## Licence

Site design and code exported from the WebForTrades pipeline for download and reuse.
