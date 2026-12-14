# EZZYY Originals

The website and shop for **EZZYY Originals** — simple, ready-to-wear boxy shirts for the modern man, from Lagos.
*Simple. Stylish. Original.*

Built with Next.js (App Router), React and plain CSS. Design by [oj.dzn](https://github.com/jataa95).

## Run it

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:3000. For a production build: `npm run build` then `npm start`.

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero reels, about, the shirt, colourways, on-body reels, how to order, contact |
| `/shop` | Every colourway, filterable by darks / brights / lights |
| `/shop/[slug]` | One colourway: photos, size, colour swatches, add to bag or buy now |
| `/saved` | Saved shirts (kept in the browser) |
| `/checkout` | Delivery details and order |

The bag and saved items live in the visitor's browser (`localStorage`), so there is no database to run.

## Taking orders and payment

- **Without Paystack (default):** checkout places the order and the confirmation screen opens WhatsApp with the full order already typed out, sent to the number in `src/content/site.ts`. The customer can also copy the order or send it on Instagram.
- **With Paystack:** set `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` (your public key, `pk_live_…` or `pk_test_…`) in the hosting environment, for example Vercel → Project → Settings → Environment Variables, then redeploy. Checkout then takes card or transfer payment before confirming.

## Editing content

| To change | Edit |
| --- | --- |
| Phone, WhatsApp, email, Instagram, tagline, sizes, nav, the steps and reel captions | `src/content/site.ts` |
| Colourways, price, sizes, photos and product copy | `src/content/products.ts` |
| Page sections and their copy | `src/components/Sections.tsx`, `Hero.tsx`, `Interactive.tsx`, `Footer.tsx` |
| Colours, type and layout | `src/app/globals.css` |
| Logo | `src/components/Logo.tsx` (traced from the brand mark) |

To add a colourway: put its photo in `public/img/` as `.webp`, then add an entry to `entries` in `src/content/products.ts` with its name, hex colour, category and images.

## Media

- `public/img/` — web-ready WebP photos and stills used by the site.
- `public/video/` — short muted H.264 loops (with `-poster.webp` stills) for the hero and reels.
- `photos/` and `videos/` — the original files from the brand's Drive, kept as the source for re-exporting.
