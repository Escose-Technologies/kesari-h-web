# Kesari Homoeopathic Hospital — website

Static website for Kesari Homoeopathic Hospital (Chomu & Jaipur), built with [Astro](https://astro.build).
Hindi is the default language (`/`); English lives under `/en/`. No database, no backend, no tracking.

## Run locally

```bash
npm install
npm run dev       # http://127.0.0.1:4322
npm run build     # outputs static files to dist/
npm run preview   # serve the production build
```

Requires Node.js 22.23+.

## Pages

| Page | Hindi | English |
|---|---|---|
| Home | `/` | `/en/` |
| About the doctor | `/doctor/` | `/en/doctor/` |
| Diseases (list + 8 detail pages) | `/diseases/`, `/diseases/kidney-stone/` … | `/en/diseases/…` |
| Gallery | `/gallery/` | `/en/gallery/` |
| Branches + Chomu / Jaipur pages | `/branches/`, `/branches/chomu/`, `/branches/jaipur/` | `/en/branches/…` |
| Patient reviews | `/reviews/` | `/en/reviews/` |
| Disclaimer & privacy | `/disclaimer/` | `/en/disclaimer/` |

## Updating the site (no coding needed for most changes)

Edit the file, save, and the site rebuilds on the next deploy. On GitHub you can edit any file in the browser
(open the file → pencil icon → "Commit changes").

| To change… | Edit |
|---|---|
| Phone, Reg. No., years of experience, patient count, Google rating, email, social links | `src/data/site.ts` |
| Branch address, **opening hours**, map link, doctor's days | `src/data/branches.ts` |
| Disease page text (symptoms, diet, FAQs…) | `src/content/diseases/hi/<name>.md` and `src/content/diseases/en/<name>.md` |
| Patient reviews shown on /reviews/ (**only with the patient's consent**) | `src/data/reviews.ts` |
| Conditions on the homepage / "also treated" list | `src/data/conditions.ts` |
| Homepage text | `src/i18n/home.ts` |
| Other page text | `src/i18n/pages.ts` |
| Button labels and small UI text | `src/i18n/ui.ts` |

### Adding photos

- **Gallery:** drop JPG/PNG/WebP files (under ~3 MB each) into the right folder in `src/assets/gallery/`:
  `clinic`, `doctor`, `team`, `camps`, `certificates`. The file name becomes the caption and sets the order,
  e.g. `03-free-camp-samod.jpg` → "free camp samod", shown third. Photos are compressed automatically.
  The homepage gallery strip and the gallery page appear automatically once there is at least one photo.
- **Doctor's photo:** put one portrait photo (ideally 4:5, e.g. 1200×1500) in `src/assets/doctor/`.
  It replaces the logo card on the homepage and the doctor page automatically.
- Blur faces of patients in camp photos unless they have given consent.

### Opening hours

In `src/data/branches.ts`, set `hours: { opens: '09:30', closes: '19:00' }` (24-hour time). Once both times
are set, they show everywhere (cards, footer, branch pages) and are added to Google's structured data.

## Content rules (important for a medical website)

- Say "इलाज उपलब्ध" / "treatment available". Never "cure", "100%", "guarantee", "बिना ऑपरेशन पथरी निकालें".
- Disease pages are general education drafts (`reviewedByDoctor: false`); the doctor should read and
  approve each one, then set `reviewedByDoctor: true`.
- Publish patient reviews/photos only with consent; use first name + place only.

## Where things live (for developers)

| What | Where |
|---|---|
| Layout, `<head>`, SEO tags, scripts | `src/layouts/Base.astro` |
| Structured data (organisation, clinics, doctor) | `src/components/Schema.astro` |
| Header / footer / sticky Call-WhatsApp-Directions bar | `src/components/Header.astro`, `Footer.astro`, `ActionBar.astro` |
| Logo (animated SVG, traced from the clinic's artwork) | `src/components/Logo.astro`, `logo-paths.ts` |
| Page bodies | `src/components/pages/*.astro` |
| Colours, fonts, animations | `src/styles/global.css` |
| Fonts (Mukta, hint-stripped, OFL) | `src/assets/fonts/` |

Performance budget: no frameworks, ~3 KB of inline JS, fonts ~150 KB. Lighthouse mobile: 99 / 100 / 100 / 100.

## Deploy

The output in `dist/` is plain static files — it works on Vercel or Cloudflare Pages with no adapter
(build command `npm run build`, output directory `dist`). Before going live:

1. Set the real domain in `astro.config.mjs` (`site:`) and `public/robots.txt`.
2. Fill in opening hours and the Jaipur Google Maps link (`src/data/branches.ts`).
3. Have the doctor approve the disease pages.
4. Add the website link to both Google Business Profiles and submit `sitemap-index.xml` in Google Search Console.

Note: Vercel's free Hobby plan is for non-commercial use; a clinic site should use Vercel Pro or Cloudflare Pages (free, commercial use allowed).
