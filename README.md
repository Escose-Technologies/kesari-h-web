# Kesari Homoeopathic Hospital — website

Static website for Kesari Homoeopathic Hospital (Chomu & Jaipur), built with [Astro](https://astro.build).
Hindi is the default language (`/`), English lives under `/en/`.

## Run locally

```bash
npm install
npm run dev       # http://127.0.0.1:4322
npm run build     # outputs static files to dist/
npm run preview   # serve the production build
```

Requires Node.js 22.23+.

## Where things live

| What | Where |
|---|---|
| Clinic facts (phone, reg. no., years, patients, rating) | `src/data/site.ts` |
| Branch addresses, hours, map links | `src/data/branches.ts` |
| Button labels and small UI text (Hindi + English) | `src/i18n/ui.ts` |
| Colours, fonts, animations | `src/styles/global.css` |
| Logo (animated SVG) | `src/components/Logo.astro` |
| Pages | `src/pages/` (Hindi) and `src/pages/en/` (English) |
| Gallery photos | `src/assets/gallery/<category>/` |

## Adding gallery photos

Drop images (JPG/PNG/WebP, under ~3 MB each) into the right folder in `src/assets/gallery/`
(`clinic`, `doctor`, `team`, `camps`, `certificates`). The build compresses them automatically.
File names become captions and set the order, e.g. `03-free-camp-samod.jpg`.

## Deploy

Static output (`dist/`) — works on Vercel or Cloudflare Pages with no adapter.
