# Kesari Homoeopathic Hospital — Website Plan (v2)

> v2 replaces the first plan. The earlier research notes are in `docs/research-notes-v1.md`.
> Working demo of the logo animation: `designs/logo-animation.html`.

## Facts used in this plan
| Item | Value | Status |
|---|---|---|
| Name | **Kesari Homoeopathic Hospital** (केसरी होम्योपैथिक हॉस्पिटल), "Hospital" for both branches | ✅ |
| Doctor | Dr. Dinesh Shyoran (डॉ. दिनेश श्योराण), **BHMS** only for now (more qualifications later) | ✅ |
| Reg. No. | 8427 | ✅ (board name optional, can be added later) |
| Experience | 15+ years | ✅ |
| Patients | **3,000+** (treated and under treatment). Shown as "3000+ मरीज़ों का भरोसा" | ✅ |
| Main mobile / WhatsApp | 99837 42000 | ✅ |
| Chomu branch | Opposite Bharat Petroleum, Jaipur Road, Chomu, Rajasthan 303702. Phone 99837 42000. Open all 7 days, closes 7 PM. 4.9★ from 369 Google reviews | ✅ Opening time still to confirm |
| Jaipur branch | Shop No. 11, Vinayak Complex, 7 No. Chauraha / Jagatpura Flyover Road, Jaipur, Rajasthan 302017. Phone **95096 36212**. Open all 7 days | ✅ Hours and Maps link still to confirm |
| Doctor availability | All 7 days (both branches) | ✅ For now |
| Logo | Redrawn from the Chomu flex board as clean vectors: `brand/` (SVG + PNG) | ✅ |

**Listing clean-up:**
- The Jaipur branch is listed on Justdial and Google as "Kesari Homoeopathic" and "Kesari Homeopathic & Aesthetic Clinic".
- Rename it to "Kesari Homoeopathic Hospital – Jaipur" so every listing matches the website (see §10).

**Found on Google Maps (29 Nov 2026):**
- **Chomu pin:** 27.1465277, 75.7288417. Use it for the schema `geo` and the Directions links.
- **Address wording:** Instagram posters say "भारत पेट्रोल पम्प के सामने, राधा स्वामी बाग, चौमूं". Add "Radha Swami Bagh" to the address.
- **Duplicate listing:** a second Google listing, "KESARI HOMOEOPATHIC HOSPITAL", is wrongly categorised as "Backpacker Hostel" at Radha Swami Bagh and has no reviews. Report it as a duplicate, or merge it from the owner's Google Business account.
- **Different business, similar name:** "Kesari Homeopathic Hospital & Store" on Garh Ganesh Rd (3.9★, 090018 44544). Not ours. Consistent naming and the website help patients tell them apart.

**What changed from the earlier mockups:**
- Option C (booking widget) is dropped, because the brief says there is no online booking.
- The build starts from **Option A (Signboard)**, restyled to the new palette.
- It borrows Option B's way of browsing diseases, in simplified form.

---

## 1. Design direction

### Palette
The signboard colours, adjusted so text stays readable (WCAG AA).

| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--kesari` | **#E4572E** | Hero band, big headings (≥24px bold), decorative areas | White on it: 3.7:1, so large text only |
| `--kesari-deep` | **#C2410C** | Buttons and links with white or small text | White on it: 5.2:1 ✅ |
| `--leaf` | **#0F7A4A** | Logo green, sampled from the flex board. Logo, icons, WhatsApp button | White on it: 5.4:1 ✅ |
| `--leaf-deep` | **#0B5E39** | Green text, hover/pressed states | White on it: 7.6:1 ✅ |
| `--haldi` | **#F5C518** | Phone number highlight, Call button, key-info chips | Ink on it: 10.5:1 ✅. Never put white text on it |
| `--ink` | **#2A211C** | Body text (warm near-black) | 15:1 on white |
| `--ink-soft` | **#5E5148** | Secondary text, used sparingly | 7:1 on white |
| `--tint` | **#FFF4EC** | Alternate section background (light saffron wash) | — |
| `--white` | #FFFFFF | Page background | — |

Your #E4572E stays the brand colour. Anywhere it carries small white text, use the deeper #C2410C. The difference is barely visible, but it keeps the text readable for elderly eyes.

### Fonts
- **Mukta** (Google Fonts, self-hosted) for both Hindi and English.
  - One family covers Devanagari and Latin, so there are fewer font files and the two languages match.
  - It stays clean and bold at small sizes on cheap phones.
- **Weights:** 400 (body) and 700 (headlines, buttons). Each Devanagari weight is about 100KB, so 800 was dropped. 700 is already very bold in Mukta.
- **Sizes on mobile:**
  - Body 18px. Devanagari needs about 2px more than Latin to read comfortably.
  - Line-height 1.7 for Hindi, 1.55 for English.
  - Headlines 30–40px.
  - Never smaller than 15px anywhere.

### Buttons
- **Size and shape:** minimum height 52px, radius 12px, Mukta 700 at 18px, always icon + text (never icon only, for elderly users).
- **Three button types:**
  - Call: `--haldi` background with ink text, and the number is always shown ("कॉल करें 99837 42000").
  - WhatsApp: `--leaf-deep` background, white WhatsApp glyph and text.
  - Directions/secondary: `--kesari-deep` background with white text, or a white button with a 2px kesari-deep border.
- **Press feedback:** `:active` scales to 0.97 over 100ms.
- **Keyboard focus:** a 3px `--leaf-deep` outline, offset 3px.

### Photo style and mood
- **Photos:**
  - Only real photos, taken on a good phone in daylight with no beauty filters.
  - Doctor: white coat, at his desk or in front of the medicine shelves. Portrait 4:5 and one landscape shot.
  - Clinic: the signboard exterior, reception, waiting area, dispensary.
  - Health camps: wide shots with people. Blur patient faces unless you have consent.
  - Certificates: scanned flat, not photographed at an angle.
- **Mood:** warm, local and trustworthy.
  - Saffron hero band like the signboard, then lots of white space.
  - Small green leaf shapes as the only decoration.
  - No gradients or stock imagery.

---

## 2. Sitemap
Hindi is the default language at `/`. English lives under `/en/`. Slugs stay in English to keep URLs clean.

| Page | URL (hi / en) | Purpose |
|---|---|---|
| Home | `/` · `/en/` | Build trust quickly, then Call / WhatsApp / Directions |
| About Doctor | `/doctor/` | Qualifications, Reg. No., experience, approach, certificates |
| Diseases We Treat | `/diseases/` | Grid of all conditions, grouped |
| Disease detail (×8 to start) | `/diseases/kidney-stone/` etc. | Main lever for SEO and patient questions. One template, written in Markdown |
| Branches / Contact | `/branches/` | Both branches side by side, with the doctor's weekly schedule |
| Chomu branch | `/branches/chomu/` | Local SEO landing page. The Chomu Google profile links here |
| Jaipur branch | `/branches/jaipur/` | Local SEO landing page. The Jaipur Google profile links here |
| Gallery | `/gallery/` | Photos in categories, with a lightbox |
| Patient Reviews | `/reviews/` | Selected reviews (with consent), plus links to both Google profiles |
| Disclaimer & Privacy | `/disclaimer/` | Medical disclaimer, consent note, privacy |

Ten templates in total, and every page exists in both languages.

---

## 3. Homepage layout (mobile-first, top to bottom)

```
┌──────────────────────────────┐
│ [logo●] केसरी होम्योपैथिक      EN│  1 Header (not sticky; the bottom bar is)
├──────────────────────────────┤
│▓▓▓▓▓▓▓ saffron band ▓▓▓▓▓▓▓▓▓│  2 Hero
│ पुरानी बीमारियों का             │
│ सुरक्षित होम्योपैथिक इलाज         │
│ डॉ. दिनेश श्योराण, BHMS          │
│ पंजीकरण सं. 8427                 │
│ [ कॉल करें 99837 42000 ] haldi │
│ [ WhatsApp पर संदेश ]  green   │
│      (doctor photo)  🍃 🍃      │
├──────────────────────────────┤
│ 15+ वर्ष │ 3000+ मरीज़ │ 2 शाखाएँ │ 4.9★│  3 Trust counters
├──────────────────────────────┤
│ इन समस्याओं में इलाज उपलब्ध       │  4 Diseases (2-col cards)
│ [पथरी] [चर्म रोग] [बाल] [दमा]...  │
├──────────────────────────────┤
│ (photo) डॉक्टर से मिलिए           │  5 Doctor teaser
├──────────────────────────────┤
│ इलाज कैसे होता है  1 → 2 → 3     │  6 How treatment works
├──────────────────────────────┤
│ [चौमूं शाखा]  [जयपुर शाखा]        │  7 Branches
├──────────────────────────────┤
│ ▢▢▢ ▢▢▢  पूरी गैलरी देखें         │  8 Gallery preview
├──────────────────────────────┤
│ "…" "…"  Google पर सभी समीक्षाएँ   │  9 Reviews
├──────────────────────────────┤
│▓ आज ही कॉल करें [Call][WhatsApp]▓│ 10 Final call to action
│ footer: addresses · Reg · legal │ 11 Footer
╞══════════════════════════════╡
│ 📞 कॉल │ 💬 WhatsApp │ 📍 रास्ता │  Sticky bottom bar (all pages)
└──────────────────────────────┘
```

| # | Section | Hindi / English copy | Buttons | Animation |
|---|---|---|---|---|
| 1 | Header | Logo + "केसरी होम्योपैथिक हॉस्पिटल"; "EN" toggle | Small call icon (desktop shows full buttons) | Logo intro (once per visit); leaf sways on tap or hover |
| 2 | Hero | **H1:** "पुरानी बीमारियों का सुरक्षित होम्योपैथिक इलाज" / "Safe homoeopathic treatment for long-standing illnesses". **Sub:** "15+ वर्षों का अनुभव, चौमूं और जयपुर में" / "15+ years of care in Chomu and Jaipur". Doctor name and Reg. No. on their own lines | Call (haldi) + WhatsApp (green) | H1 slides up with no fade (it is the main content Lighthouse measures, so it must appear at once). Sub-text and buttons fade up, 120ms apart. Three soft leaves float in the background |
| 3 | Trust counters | 15+ वर्ष अनुभव · 3000+ मरीज़ों का भरोसा · 2 शाखाएँ · 4.9★ Google | — | Numbers count up once, when scrolled into view |
| 4 | Diseases | "इन समस्याओं में इलाज उपलब्ध है" / "Treatment available for". Eight cards: Hindi name, English below, small icon | "सभी बीमारियाँ देखें" | Cards reveal one after another (60ms apart); lift on tap or hover |
| 5 | Doctor teaser | "डॉ. दिनेश श्योराण से मिलिए" + two lines about how he works | "डॉक्टर के बारे में" | Reveal |
| 6 | How it works | A real sequence, so numbers are fine. 1: Call or WhatsApp. 2: Visit for a detailed case history. 3: Personal medicine and follow-ups | — | Reveal, one step after another |
| 7 | Branches | Two cards with address, hours, the doctor's days, and today's open/closed status | Call · Directions on each card | Reveal; cards lift |
| 8 | Gallery preview | Six real photos | "पूरी गैलरी देखें" | Images fade in as they load |
| 9 | Reviews | Three short quotes (with consent) | "Google पर सभी समीक्षाएँ पढ़ें" (Chomu / Jaipur) | Reveal |
| 10 | Final call to action | "आज ही परामर्श के लिए संपर्क करें" / "Call or WhatsApp today" | Call + WhatsApp | Reveal |
| 11 | Footer | Both addresses and hours, Reg. No., disclaimer, links | — | None |

---

## 4. Key pages

**About Doctor (`/doctor/`)**
- Content, in order:
  1. Portrait photo.
  2. Name, qualifications, and Reg. No. 8427 with the issuing board.
  3. 15+ years of experience.
  4. Where he studied.
  5. His approach to treatment: detailed case history, one remedy chosen for each patient, follow-ups.
  6. Which days he is at each branch.
  7. A strip of certificate thumbnails that opens the lightbox.
  8. Call / WhatsApp buttons.
- **You write:** about 150 words on his story and approach, education details, years in Chomu and Jaipur, memberships or awards.

**Diseases We Treat (`/diseases/` and detail pages)**
- **List page:** cards grouped as Skin & Hair, Breathing & Allergy, Stomach, Kidney & Urinary, Women's Health, Joints, Children, Long-standing illnesses.
- **Detail page template:**
  1. What it is (two simple lines).
  2. Common symptoms.
  3. How homoeopathic treatment is approached.
  4. How long treatment usually takes.
  5. Diet and lifestyle tips.
  6. When to see a hospital urgently.
  7. Three FAQs.
  8. Call / WhatsApp. The WhatsApp message is pre-filled with the disease name.
- **You write:** the final list of 8 priority conditions, and per condition 3–5 symptoms, a typical treatment duration, and diet do's and don'ts. I'll draft; the doctor checks the medical content.

**Gallery (`/gallery/`)**
- Category filter chips: सभी / क्लिनिक / डॉक्टर / टीम / स्वास्थ्य शिविर / प्रमाण पत्र.
- The chips work as page anchors, with no JavaScript filtering.
- Lazy-loaded grid of square thumbnails.
- A `<dialog>` lightbox with swipe, arrows, Esc and a close button.
- **You provide:** photos sorted into folders (see §12).

**Branches / Contact (`/branches/`)**
- Both branches with full details.
- The doctor's weekly schedule (§8).
- A static map image linking to Google Maps. No embedded map, because it is slow.
- Separate landing pages for Chomu and Jaipur repeat this information with local wording for SEO.

**Patient Reviews (`/reviews/`)**
- 6–10 reviews, chosen with the patient's consent. Use first name and village only.
- One button per branch: "Google पर सभी समीक्षाएँ पढ़ें / लिखें".
- Don't embed a Google reviews widget. They are heavy third-party scripts.

---

## 5. Mobile experience
- **Sticky bottom bar** on every page (hidden on desktop, where the header has the buttons):
  - Three equal buttons, 64px tall plus phone safe-area space: **📞 कॉल** (haldi) | **💬 WhatsApp** (leaf-deep) | **📍 रास्ता** (kesari-deep).
  - "रास्ता" (Directions) opens a small popover with two choices, "चौमूं शाखा" and "जयपुर शाखा". Each opens Google Maps directions.
  - The page gets `padding-bottom` so the footer isn't hidden behind the bar.
- **Tap targets:** at least 48×48px with 8px gaps, and no links placed close together inside paragraphs.
- **Elderly-friendly:**
  - 18px body text and high-contrast ink. No grey-on-grey text.
  - The phone number is always visible as text, not only behind an icon.
  - Hindi first, short sentences, no jargon.
  - No pop-ups, no auto-playing anything, no carousels.
- **Pre-filled WhatsApp message:**
  - `https://wa.me/919983742000?text=` + URL-encoded "नमस्ते डॉक्टर साहब, मुझे परामर्श के लिए जानकारी चाहिए।"
  - On a disease page it adds "(पथरी के बारे में)" or the relevant condition.

```html
<nav class="actionbar" aria-label="संपर्क">
  <a class="ab-call" href="tel:+919983742000">📞 <span>कॉल</span></a>
  <a class="ab-wa" href="https://wa.me/919983742000?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%A4%E0%A5%87...">
    <svg class="wa-icon" aria-hidden="true">…</svg> <span>WhatsApp</span></a>
  <button class="ab-dir" popovertarget="dir-pop">📍 <span>रास्ता</span></button>
</nav>
<div id="dir-pop" popover>
  <a href="https://maps.google.com/?q=Kesari+Homoeopathic+Hospital+Chomu">चौमूं शाखा</a>
  <a href="https://maps.google.com/?q=...Jaipur">जयपुर शाखा</a>
</div>
```

```css
.actionbar{position:fixed;inset:auto 0 0 0;display:grid;grid-template-columns:repeat(3,1fr);
  padding-bottom:env(safe-area-inset-bottom);z-index:50}
.actionbar>*{min-height:64px;display:flex;gap:6px;align-items:center;justify-content:center;
  font:700 17px/1 Mukta,sans-serif;border:0}
.ab-call{background:var(--haldi);color:var(--ink)}
.ab-wa{background:var(--leaf-deep);color:#fff}
.ab-dir{background:var(--kesari-deep);color:#fff}
body{padding-bottom:calc(64px + env(safe-area-inset-bottom))}
@media (min-width:1024px){.actionbar{display:none}body{padding-bottom:0}}
```
The Popover API works in current Chrome, Safari and Firefox. For any browser without it, one line of JS swaps the button for a link to `/branches/`.

---

## 6. Animation plan

### The logo (redrawn from the Chomu flex board, in `brand/`)
The website uses the **same mark as the signboard**, redrawn as clean vector shapes, so it stays sharp at any size. It is traced from the Google Maps photo of the board.

**The mark:**
- A green crescent swoosh that rises on the left and flows into a large leaf at the top right. The leaf has a light vein near its lower edge.
- A serif **K** inside.
- On the red board, every green shape has a thin white outline.
- The green is the board's emerald, **#0F7A4A** (corrected for the photo being in shade).
- The K is built from shapes rather than a font, so the file has no font dependency.

| File | Use |
|---|---|
| `brand/logo-mark.svg` | Main logo on white or light backgrounds (website header, prescriptions, letterhead) |
| `brand/logo-mark-on-red.svg` | With the white outline, exactly like the board. For red/saffron backgrounds, posters, flex prints |
| `brand/logo-badge.svg` | The mark on a white circle, for round placements |
| `brand/favicon.svg` | Simplified (no vein, bolder K) for 16–48px |
| `brand/png/profile-photo-1024.png` | Google Business Profile, WhatsApp Business, Instagram, Facebook display picture |
| `brand/png/apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `favicon-32.png` | Website icons |
| `brand/png/logo-mark-1024.png`, `-512.png`, `logo-mark-on-red-1024.png` | Transparent PNGs for print, Word, Canva |

The earlier leaf-with-vein-K design is kept in `brand/old-leaf-k/` for reference only.

**Animation ("Sprout"), 1.4s, once per visit:**
1. The swoosh sweeps around from the leaf's base, counter-clockwise, like the board's curve being drawn.
2. The leaf grows out from its base with a slight springy overshoot.
3. The vein draws along the leaf.
4. The K fades up.

The live demo, including the flex board rebuilt as an HTML banner, is `designs/logo-animation.html`.

- **When it plays:** once per browser session, on the first page load. Navigating between pages shows the static logo, because replaying it on every page gets irritating.
- **Hover/tap:** the leaf sways gently on its base (±5°, 1.2s). The sway sits on a separate wrapper group, so it never clashes with the intro animation.
- **Splash screen: don't add one.** Even 1.5s delays the first screen and hurts the Lighthouse score, and repeat visitors find it annoying. The header logo intro gives the same effect without blocking content.

### Logo code (final). This is the same code that runs in `designs/logo-animation.html`
```html
<!-- in <head>: play the intro only on the first page of a visit -->
<script>try{if(!sessionStorage.getItem('kLogo')){document.documentElement.classList.add('intro');sessionStorage.setItem('kLogo','1')}}catch(e){}</script>

<a class="brand" href="/" aria-label="केसरी होम्योपैथिक हॉस्पिटल — होम">
  <svg viewBox="2 -2 124 124" width="52" height="52" aria-hidden="true">
    <defs><mask id="swm-h" maskUnits="userSpaceOnUse" x="-20" y="-20" width="170" height="170">
      <path class="sw-mask" d="M53 20A45 45 0 1 0 110 70" fill="none" stroke="#fff" stroke-width="28"/></mask></defs>
    <g mask="url(#swm-h)"><path class="k-fill" d="M47 24A47 47 0 1 0 104.8 79.2A43 43 0 1 1 47 24Z"/></g>   <!-- swoosh -->
    <g class="leaf-sway"><g class="leaf-grow">
      <path class="k-fill" d="M46.5 24.5C58 2 96 -6 118 32C98 38 66 40 46.5 24.5Z"/>                       <!-- leaf -->
      <path class="k-rib" d="M50 26Q80 30 113 31.5"/>                                                        <!-- vein -->
    </g></g>
    <g class="k-letter k-fill">                                                                               <!-- serif K -->
      <rect x="44" y="47" width="7.5" height="38"/><rect x="38.5" y="45.5" width="18.5" height="3" rx=".6"/>
      <rect x="38.5" y="83.5" width="18.5" height="3" rx=".6"/><path d="M50 70L76 48.5L80.5 48.5L52 73Z"/>
      <rect x="69" y="45.5" width="17" height="3" rx=".6"/><path d="M57 64.5L63 60.5L88 84L79 84Z"/>
      <rect x="73" y="83.5" width="18" height="3" rx=".6"/>
    </g>
  </svg>
  <span class="wordmark">केसरी होम्योपैथिक हॉस्पिटल<small>Kesari Homoeopathic Hospital</small></span>
</a>
```
```css
:root{--ease-draw:cubic-bezier(.65,0,.35,1);--ease-grow:cubic-bezier(.34,1.56,.64,1);--ease-out:cubic-bezier(.2,.7,.2,1)}
.k-fill{fill:var(--leaf)}
.k-rib{fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round}
.ol{display:none;fill:#fff;stroke:#fff;stroke-width:3.4;stroke-linejoin:round}   /* white outline layer, */
.on-red .ol{display:inline}                                                        /* only on red/saffron  */
.leaf-grow,.leaf-sway{transform-box:view-box;transform-origin:46px 25px}
.k-letter{transform-box:fill-box;transform-origin:center}

/* intro: swoosh sweeps → leaf grows → vein draws → K appears (1.4s, plays once) */
.intro .sw-mask{stroke-dasharray:200;stroke-dashoffset:200;animation:draw .7s var(--ease-draw) forwards}
.intro .leaf-grow{animation:grow .6s var(--ease-grow) .5s both}
.intro .k-rib{stroke-dasharray:66;stroke-dashoffset:66;animation:draw .35s ease-out 1s forwards}
.intro .k-letter{animation:k-in .4s var(--ease-out) 1s both}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes grow{from{transform:scale(0) rotate(-20deg)}to{transform:none}}
@keyframes k-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}

/* gentle sway on hover / tap (separate <g>, so no clash with the intro) */
@media (hover:hover){.brand:hover .leaf-sway{animation:sway 1.2s ease-in-out}}
.brand:active .leaf-sway{animation:sway 1.2s ease-in-out}
@keyframes sway{25%{transform:rotate(-5deg)}60%{transform:rotate(3deg)}}
```
- **Swoosh reveal:** the swoosh is a filled crescent, not a line, so it can't be "drawn" directly. Instead, a thick stroke inside an SVG `<mask>` draws along the curve and uncovers it.
- **Unique IDs:** each logo on a page needs its own mask `id`. `Logo.astro` will generate one.
- **No JS or reduced motion:** the logo simply shows complete.
- **Flex-board banner:** the version on red adds the white outline layer (`.ol`) under each shape. `designs/logo-animation.html` shows it rebuilt as an HTML banner: logo, REG. NO. - 8427, a large केसरी, stacked होम्योपैथिक हॉस्पिटल, and the yellow Mob. number. It can sit at the top of the homepage hero.

### Site animations: timing reference
| Element | Trigger | Effect (transform/opacity only) | Duration | Easing | Delay / stagger |
|---|---|---|---|---|---|
| Logo intro | First load per session | See above | 1.4s total | draw / grow / out | — |
| Hero H1 | Load | `translateY(12px)` → 0, **no fade**, so it appears at once | 500ms | `--ease-out` | 0 |
| Hero sub-text, buttons | Load | fade + `translateY(12px)` | 500ms | `--ease-out` | 120ms, 240ms |
| Hero leaves (×3) | Always | drift `translate(±12px, -18px)` and `rotate(12deg)`, opacity 0.14 | 14s / 16s / 18s loops | ease-in-out | offset so they're out of sync |
| Section reveal | 15% scrolled into view, once | fade + `translateY(16px)` | 500ms | `--ease-out` | 60ms × item position |
| Counters | In view, once | Number counts up with an ease-out curve | 1200ms | cubic ease-out | — |
| Card lift | Hover (devices that can hover) | `translateY(-3px)`; the shadow sits on a `::after` layer whose opacity changes | 180ms | `--ease-out` | — |
| Card / button press | `:active` | `scale(.97)` | 100ms | ease-out | — |
| Gallery thumbnails | Image loaded | opacity 0 → 1 over a dominant-colour placeholder | 300ms | ease-out | — |
| Lightbox | Open / close | opacity plus `scale(.96)` → 1, using `<dialog>` and `@starting-style` | 200ms / 150ms | `--ease-out` | — |
| WhatsApp icon pulse | Every 8s, starting 2s after load | icon `scale(1)` → 1.15 → 1 during the first 15% of each 8s loop | 8s loop | ease-out | 2s |
| Hindi ⇄ English switch | Navigation | Crossfade between pages using CSS `@view-transition` (no JS) | 200ms | ease | — |

Why the WhatsApp pulse uses an 8s loop: a constant pulse is distracting and keeps the GPU busy. A short pulse every 8s still gets noticed.

### Scroll reveal and counters (about 0.6KB of JS)
```html
<section data-reveal>…</section>
<div class="cards"><a class="card" data-reveal style="--i:0">…</a><a class="card" data-reveal style="--i:1">…</a></div>
<b class="count" data-count="15">15</b>+   <!-- real number in HTML: correct with JS off + for Google -->
```
```css
.reveal-on [data-reveal]{opacity:0;transform:translateY(16px);
  transition:opacity .5s var(--ease-out),transform .5s var(--ease-out);transition-delay:calc(var(--i,0)*60ms)}
.reveal-on [data-reveal].is-visible{opacity:1;transform:none}
.count{font-variant-numeric:tabular-nums;display:inline-block;min-width:2ch} /* no layout shift */
```
```js
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !('IntersectionObserver' in window)) return;      // content simply shows
  document.documentElement.classList.add('reveal-on');
  const countUp = el => {
    const end = +el.dataset.count, t0 = performance.now();
    const step = t => { const p = Math.min((t - t0) / 1200, 1);
      el.textContent = Math.round(end * (1 - (1 - p) ** 3)).toLocaleString('en-IN');
      if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) {
      e.target.classList.add('is-visible');
      e.target.querySelectorAll('[data-count]').forEach(countUp);
      if (e.target.dataset.count) countUp(e.target);
      io.unobserve(e.target);                                    // play once
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-reveal],[data-count]').forEach(el => io.observe(el));
})();
```
Content above the fold never gets `data-reveal`, so nothing visible on first load starts hidden.

### Global motion rules (in `global.css`)
```css
@media (prefers-reduced-motion: no-preference){ @view-transition{navigation:auto} }
::view-transition-old(root),::view-transition-new(root){animation-duration:.2s}
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;
    transition-duration:.01ms!important;scroll-behavior:auto!important}
}
```
- **Libraries:** none. No GSAP, AOS, Swiper or lightbox libraries. Everything is CSS + SVG + about 2KB of hand-written JS in total.
- **What gets animated:** only `transform` and `opacity`. Shadows are faked with an `::after` layer whose opacity changes.
- **`will-change`:** only on the three hero leaves.

---

## 7. Trust elements: what and where
| Element | Where |
|---|---|
| Reg. No. 8427 (+ board) | Hero (under the doctor's name), About Doctor, footer of every page, schema |
| 15+ years | Hero sub-line, counter band, About Doctor |
| Patients (3000+) | Counter band, About Doctor |
| Google rating (4.9★, 369) | Counter band, and a link to Google on Reviews. Stored once in `site.ts` and refreshed every few months so it doesn't go stale |
| Real photos | Hero doctor photo, gallery preview, About page |
| Certificates | About Doctor strip, plus a "प्रमाण पत्र" gallery category |
| Two branches | Counter band, branch cards, footer |
| Health camps | Gallery category, and optionally one line on the homepage ("[N] free health camps held") |

**Not used:**
- Self-written review "schema stars". Google ignores self-serving review markup for local businesses, and it can trigger a manual penalty.
- Badges like "No. 1" or "Best".

---

## 8. Two-branch handling
All branch information lives in one data file, so cards, footer, schema, pop-ups and branch pages always agree:
```ts
// src/data/branches.ts
export const branches = [
  { id:'chomu', name:{hi:'चौमूं शाखा', en:'Chomu branch'},
    address:{hi:'भारत पेट्रोलियम के सामने, जयपुर रोड, चौमूं, राजस्थान 303702',
             en:'Opp. Bharat Petroleum, Jaipur Road, Chomu, Rajasthan 303702'},
    phone:'+919983742000', whatsapp:'919983742000',
    maps:'https://maps.app.goo.gl/8xE8oEDmBRqwwZ6N8', geo:{lat:27.1465277, lng:75.7288417},
    hours:{ daily:['??:??','19:00'] },                    // open 7 days; opening time to confirm
    doctorDays:'all' },
  { id:'jaipur', name:{hi:'जयपुर शाखा', en:'Jaipur branch'},
    address:{hi:'दुकान नं. 11, विनायक कॉम्प्लेक्स, 7 नं. चौराहा / जगतपुरा फ्लाईओवर रोड, जयपुर, राजस्थान 302017',
             en:'Shop No. 11, Vinayak Complex, 7 No. Chauraha / Jagatpura Flyover Road, Jaipur, Rajasthan 302017'},
    phone:'+919509636212', whatsapp:'919983742000',       // WhatsApp: main number unless told otherwise
    maps:'https://www.google.com/maps/search/?api=1&query=Kesari+Homoeopathic+Vinayak+Complex+Jagatpura+Jaipur',
    hours:{ daily:['??:??','??:??'] },                    // open 7 days; times to confirm
    doctorDays:'all' },
];
```
**Which number the Call button uses:**
- On Jaipur pages (`/branches/jaipur/` and the Jaipur card), Call dials **95096 36212**.
- Everywhere else, including the sticky bar, it dials the main number **99837 42000**.
- WhatsApp always goes to 99837 42000.
- **Branch cards:** they sit side by side on desktop and stack on phones. Each card shows:
  - the branch name as a heading
  - the address
  - a weekly hours table
  - a "डॉक्टर उपलब्ध: सोम, बुध, शुक्र" (doctor available) line
  - Call and Directions buttons
- **"Open now" status:** a tiny script works out "आज खुला · शाम 7 बजे तक" / "आज बंद" from India time. Without JS the card simply shows the hours table.
- **Weekly schedule grid** on `/branches/`: seven rows (Mon–Sun), showing which branch the doctor is at each day. If another doctor sits at a branch, add a row for each doctor.
- **Directions:** always two clear choices, never one ambiguous "directions" link.
- **One name everywhere:** Google, Justdial and the website should all use the same name. Right now Jaipur appears as "Kesari Homoeopathic **Clinic**" and Chomu as "**Hospital**". Decide on one.

---

## 9. Content plan

**Taglines (pick one as the main line)**

| Hindi | English |
|---|---|
| प्राकृतिक उपचार, व्यक्तिगत देखभाल | Natural remedies, personal care |
| पुरानी बीमारियों का सुरक्षित होम्योपैथिक इलाज | Safe homoeopathic treatment for long-standing illnesses |
| 15 वर्षों का भरोसा — चौमूं और जयपुर में | 15 years of trust, in Chomu and Jaipur |
| हर मरीज़ के लिए अलग दवा, पूरी जाँच के बाद | A remedy chosen for you, after a full case history |

**Wording to avoid:**
- "जड़ से खत्म" (wipes it out from the root), "100% इलाज" (100% cure), "गारंटी" (guarantee), "बिना ऑपरेशन पथरी निकालें" (removes stones without surgery). See §13.
- The earlier Option A mockup used "जड़ से इलाज" (cure from the root). It is replaced here.

**Text needed from you**

| Page | What to write | Length |
|---|---|---|
| Home | Choose a tagline; patient count; 8 conditions | — |
| About Doctor | Story and approach, education, registration board, awards | ~150 words |
| Disease pages (×8) | Symptoms, usual treatment duration, diet tips. I draft, the doctor checks | ~300 words each |
| Branches | Exact addresses, Maps links, hours, doctor days, holidays | Facts |
| Reviews | 6–10 reviews with consent (WhatsApp screenshots are fine; I'll type them out) | — |
| Gallery | Photos sorted into folders | — |
| Disclaimer | I draft; you approve | — |

English versions: I translate everything from the Hindi, and you review.

---

## 10. Local SEO plan

**Target keywords**
- **Chomu (easiest to win):**
  - homeopathy doctor in Chomu
  - homeopathic hospital Chomu
  - homeopathy clinic Chomu Jaipur road
  - चौमूं होम्योपैथिक डॉक्टर
  - चौमूं में होम्योपैथी इलाज
- **Jaipur:**
  - Go after Jagatpura / Pratap Nagar first: "homeopathy doctor Jagatpura", "homeopathic clinic Jagatpura Jaipur".
  - "best homeopathic clinic Jaipur" is very competitive. Aim for it later, through the disease pages.
- **Disease + place:**
  - kidney stone homeopathy treatment Chomu/Jaipur
  - psoriasis homeopathy Jaipur
  - पथरी का होम्योपैथिक इलाज
  - बाल झड़ने का होम्योपैथिक इलाज

**Page titles (≤ 60 characters where possible)**
- Home (hi): `केसरी होम्योपैथिक हॉस्पिटल – चौमूं व जयपुर | डॉ. दिनेश श्योराण`
- Home (en): `Kesari Homoeopathic Hospital – Homeopathy Doctor in Chomu & Jaipur`
- Chomu page: `Homeopathy Doctor in Chomu – Kesari Homoeopathic Hospital`
- Jaipur page: `Homeopathic Clinic in Jagatpura, Jaipur – Kesari Homoeopathic`
- Disease page: `Kidney Stone Homeopathic Treatment – Chomu & Jaipur | Kesari`

**Technical**
- `hreflang` hi-IN / en-IN with canonical URLs.
- `@astrojs/sitemap` (aware of both languages) and `robots.txt`.
- Open Graph image (signboard + logo) for good WhatsApp link previews. This matters, because most sharing happens on WhatsApp.

**Schema (JSON-LD in `Base` layout, generated from `branches.ts`)**
```json
{
  "@context":"https://schema.org",
  "@graph":[
    {"@type":"MedicalOrganization","@id":"https://DOMAIN/#org","name":"Kesari Homoeopathic Hospital",
     "alternateName":"केसरी होम्योपैथिक हॉस्पिटल","url":"https://DOMAIN/","logo":"https://DOMAIN/logo.png",
     "telephone":"+91-9983742000","sameAs":["https://www.instagram.com/kesarihomoeopathic_/","FACEBOOK_URL"]},
    {"@type":"MedicalClinic","@id":"https://DOMAIN/branches/chomu/#clinic","name":"Kesari Homoeopathic Hospital – Chomu",
     "parentOrganization":{"@id":"https://DOMAIN/#org"},"telephone":"+91-9983742000",
     "address":{"@type":"PostalAddress","streetAddress":"Opp. Bharat Petroleum, Jaipur Road","addressLocality":"Chomu",
       "addressRegion":"Rajasthan","postalCode":"303702","addressCountry":"IN"},
     "geo":{"@type":"GeoCoordinates","latitude":0,"longitude":0},
     "openingHoursSpecification":[{"@type":"OpeningHoursSpecification","dayOfWeek":["Monday","Tuesday"],"opens":"09:30","closes":"19:00"}],
     "hasMap":"GOOGLE_MAPS_URL"},
    {"@type":"MedicalClinic","@id":"https://DOMAIN/branches/jaipur/#clinic","name":"Kesari Homoeopathic Hospital – Jaipur", "…":"same shape"},
    {"@type":"Person","@id":"https://DOMAIN/doctor/#person","name":"Dr. Dinesh Shyoran","jobTitle":"Homoeopathic Physician",
     "hasCredential":{"@type":"EducationalOccupationalCredential","credentialCategory":"degree","name":"BHMS"},
     "worksFor":[{"@id":"https://DOMAIN/branches/chomu/#clinic"},{"@id":"https://DOMAIN/branches/jaipur/#clinic"}]}
  ]
}
```
Plus `FAQPage` on disease pages and `BreadcrumbList` on inner pages.

**Google Business Profile tips (both locations)**
- **One profile per branch:**
  - Primary category **"Homeopath"**.
  - Website link goes to that branch's page, not the homepage.
  - Add `?utm_source=gbp&utm_medium=organic&utm_campaign=chomu` to the link so you can see how many visits each profile sends.
- **Consistent details:** exactly the same name, address and phone on the profile, the website, Justdial and Facebook.
- **Keep it current:** set holiday hours, and add 3–5 real photos every month (the clinic, camps, the team).
- **Reviews:** put a QR code at the reception that opens "write a review". Reply to every review politely, without mentioning any patient's condition.
- **Jaipur profile:** claim or verify it if it doesn't exist yet. Right now only Justdial shows the Jaipur clinic.
- **Name:** don't stuff keywords into the business name (e.g. "Best Homeopathy Doctor Chomu"). It breaks Google's rules and can get the profile suspended.

---

## 11. Performance plan (target: Lighthouse mobile 95+)

**Images**
- Astro's built-in image pipeline (`astro:assets` + sharp, at build time) outputs AVIF and WebP in 400, 800 and 1200px widths.
- Every image has `width`/`height` so the layout doesn't jump.
- Below-the-fold images use `loading="lazy" decoding="async"`.
- Size budgets: gallery thumbnails ≤ 40KB; hero doctor photo ≤ 60KB with `fetchpriority="high"`.

**Fonts**
- Self-host Mukta (via `@fontsource/mukta`): woff2 only, Devanagari and Latin subsets, three weights.
- `font-display: swap`, with a size-adjusted fallback so text doesn't jump when the font arrives.
- Preload only the Devanagari 800 file used by the hero headline.

**CSS**
- One small tokens file plus Astro's scoped component styles.
- Inlined into the HTML (`build.inlineStylesheets: 'always'`), so no stylesheet blocks the first paint. Target under 20KB.

**JavaScript**
- No framework. Inline scripts only:
  - logo flag (~0.2KB)
  - reveal + counters (~0.6KB)
  - open-now status (~0.3KB)
  - popover fallback
  - lightbox (~1.5KB, gallery page only)
- Total under 3KB gzipped.

**Third parties: none.**
- No Google Maps iframe: a static map image plus a link instead. The iframe alone is over 500KB of JS.
- No WhatsApp chat widgets, no review widgets, no tracking pixels.
- Analytics: Google Search Console plus the Google Business Profile insights. Add Vercel/Cloudflare Web Analytics (~1KB) only if you want it.

**The main element Lighthouse times (LCP)**
- On mobile this is the hero H1 text. It renders straight from HTML with the inlined CSS, and its slide-in starts fully visible.

**Animations**
- Only transform and opacity, so they never cause layout shift. Reveals only below the fold.

**Caching**
- Vercel/Cloudflare serve hashed assets as immutable automatically.

**Realistic numbers**
- A page this lean scores 95–100 on Lighthouse mobile. LCP lands around 1.0–1.6s under Lighthouse's simulated slow 4G.
- On real 4G with a warm cache, it is well under 1 second.
- "Under 1s on first load over 4G" depends on the network. Treat it as the goal, and Lighthouse 95+ as the pass/fail check.

**Testing**
- Lighthouse mobile for every template.
- PageSpeed Insights after deploy.
- One test on a real low-end Android phone, using Chrome DevTools remote debugging with 4× CPU slowdown.

---

## 12. Project structure (Astro, static)
```
KesariHomoeopathic/
├─ astro.config.mjs          # site URL, i18n (defaultLocale 'hi', locales ['hi','en']), sitemap
├─ package.json
├─ public/                   # favicon.svg, robots.txt, og-image.jpg, apple-touch-icon.png
├─ src/
│  ├─ assets/
│  │  ├─ brand/logo.svg      # recreated vector logo (animated inline)
│  │  ├─ doctor/             # portrait.jpg, at-desk.jpg
│  │  └─ gallery/            # ← DROP PHOTOS HERE
│  │     ├─ clinic/          #   01-signboard.jpg, 02-reception.jpg …
│  │     ├─ doctor/
│  │     ├─ team/
│  │     ├─ camps/           #   2025-03-samod-health-camp.jpg
│  │     └─ certificates/
│  ├─ components/            # Logo.astro, Header.astro, ActionBar.astro, Hero.astro, Counters.astro,
│  │                         # DiseaseCard.astro, BranchCard.astro, Schedule.astro, Gallery.astro,
│  │                         # Lightbox.astro, ReviewCard.astro, LangToggle.astro, Schema.astro
│  ├─ content/diseases/{hi,en}/kidney-stone.md …   # one Markdown file per disease per language
│  ├─ data/site.ts           # phone, WhatsApp text, reg no, years, patients, rating
│  ├─ data/branches.ts       # both branches (single source of truth)
│  ├─ i18n/ui.ts             # button labels, nav, small strings in hi + en
│  ├─ layouts/Base.astro     # <head>, fonts, schema, inline scripts, header/footer/action bar
│  ├─ pages/                 # index, doctor, diseases/[slug], branches/{index,chomu,jaipur}, gallery, reviews, disclaimer
│  │  └─ en/                 # same pages, English
│  └─ styles/global.css      # tokens, base, motion rules
├─ designs/                  # mockups + logo demo (reference only)
└─ docs/                     # plans, notes
```
Styling is plain CSS with custom properties and Astro's scoped styles. Tailwind would also work, but ten templates don't need it, and this leaves one less dependency.

**How the gallery works (no code needed to add photos)**
- At build time, the gallery page reads every image in `src/assets/gallery/*/`.
- The folder name sets the category.
- The file name sets the order and caption: `03-free-camp-samod.jpg` becomes "Free camp samod", sorted third.
- An optional `captions.hi.json` in a folder can give Hindi captions.
```astro
---
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/gallery/*/*.{jpg,jpeg,png,webp}', { eager: true });
const photos = Object.entries(files).sort(([a],[b]) => a.localeCompare(b)).map(([path, m]) => {
  const [, cat, name] = path.match(/gallery\/([^/]+)\/([^/]+)\.\w+$/)!;
  return { cat, img: m.default, alt: name.replace(/^\d+[-_]?/, '').replace(/[-_]/g, ' ') };
});
---
```
**To add photos after launch:**
1. Open the GitHub repo in a browser (phone works too).
2. Go to `src/assets/gallery/camps/`.
3. Tap **Add file → Upload files** and drag the photos in.
4. Tap **Commit**.

The site rebuilds and goes live in about a minute, already compressed. Keep originals under about 3MB each (phone "large" size is fine), so the repo stays small.

---

## 13. Things to avoid
- **Misleading health claims.** This is the biggest risk for a clinic site.
  - India's Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954 bans advertising cures for a list of conditions. As far as I know the list includes kidney and bladder stones, diabetes and others.
  - The NCH code of ethics for homoeopaths also limits self-promotion.
  - So say "इलाज उपलब्ध" (treatment available), never "इलाज की गारंटी" (guaranteed cure), "100%", "बिना ऑपरेशन पथरी निकालें" or before/after "cure" photos.
  - The doctor should confirm the current rules. The kidney-stone poster on Facebook is worth checking against them too.
- **Patient privacy.**
  - Under the DPDP Act 2023, health details and photos need written consent.
  - Use first name and village only, and blur faces in camp photos unless consent was given.
- **Heavy sliders/carousels, autoplay video, pop-ups, splash screens.** They slow the page, and elderly users miss content in them.
- **Stock photos** of foreign doctors and generic "wellness" images. They destroy trust with local patients.
- **Embedded Google Maps on every page, chat widgets, review widgets.** They add 500KB+ of JS each.
- **Text inside images** (posters as page content). Search engines and screen readers can't read it, and it can't be zoomed or translated.
- **Over-the-top animation:** bouncing icons, parallax, things moving while the patient tries to read.
- **Tiny grey text, icon-only buttons, links packed close together.**
- **Different details on Google, Justdial and the website** (name, phone, hours).
- **"Best / No. 1" claims and self-written reviews.**

---

## 14. Build and deploy roadmap
Everything stays on this machine until you approve going live.

| Phase | What happens | Done when |
|---|---|---|
| 0. Inputs (you, in parallel) | Logo file, photos, branch details, doctor days, patient count, texts | Questions below answered |
| 1. Setup ✅ | Astro 7.4, folder structure, tokens, Mukta self-hosted via Astro's fonts API, i18n config, Base layout | Done 29 Nov 2026 |
| 2. Brand + shell ✅ | Flex-board logo (animated), header with a mobile menu that wraps, footer with both branches, sticky Call / WhatsApp / Directions bar, Directions popover, WhatsApp links | Done 29 Nov 2026. Lighthouse mobile on the stub homepage: Performance 97–98, Accessibility 100, Best Practices 100, SEO 100 |
| 3. Homepage | All 11 sections with real or placeholder content, counters, reveal, hero leaves | Lighthouse mobile ≥ 95 locally |
| 4. Inner pages | Doctor, Diseases (list + 8 details from Markdown), Branches (+ Chomu and Jaipur pages), Gallery + lightbox, Reviews, Disclaimer | All templates pass Lighthouse ≥ 95 |
| 5. English | `/en/` mirror, language toggle, view-transition crossfade | Every page has a pair |
| 6. SEO | Titles/descriptions, hreflang, sitemap, schema graph, OG image, robots | Google's Rich Results Test passes |
| 7. QA | Real low-end Android, iPhone, slow 3G, keyboard, screen reader spot-check, reduced motion, content proofread by the doctor | Sign-off from you and the doctor |
| 8. Deploy (needs your OK) | Private GitHub repo, import into the host, preview URL, connect custom domain (buy e.g. `kesarihomoeopathy.in`), HTTPS is automatic | Live on the domain |
| 9. After launch | Add the website to both Google profiles, submit sitemap in Search Console + Bing, add the review QR code | Visits and calls show up in the profile insights |
| 10. Handover | One-page guide: add photos, edit a disease page, update hours/rating | You can update photos alone |

**⚠️ Hosting note.**
- Vercel's free **Hobby plan is for non-commercial use only**. A clinic website is commercial, so strictly it needs **Vercel Pro (about $20/month)**.
- **Cloudflare Pages** has a free tier that allows commercial sites, and the static output works there unchanged.
- Either way the build is identical. You choose at Phase 8.

---

## Conditions to launch with (from the clinic's Justdial, Facebook and Instagram; can change later)
**Homepage: 8 cards**

| # | Hindi | English | Covers |
|---|---|---|---|
| 1 | पथरी | Kidney stones | Kidney, ureter and bladder stones (the clinic already promotes this) |
| 2 | चर्म रोग | Skin problems | Psoriasis, eczema, acne, vitiligo, fungal infections |
| 3 | बाल झड़ना | Hair fall | Hair fall, dandruff, alopecia |
| 4 | दमा व एलर्जी | Asthma & allergy | Asthma, allergic cough, sinus, rhinitis |
| 5 | पेट रोग | Stomach problems | Acidity, gas, IBS, constipation, piles |
| 6 | महिला रोग | Women's health | PCOD, irregular periods, thyroid, leucorrhoea |
| 7 | निःसंतानता | Infertility | Male and female infertility (listed on Justdial) |
| 8 | जोड़ों का दर्द | Joint pain | Arthritis, gout, back pain, cervical pain |

**Also on the full Diseases page (no detail page at launch):**
- बच्चों के रोग: child health, tonsils, low immunity
- माइग्रेन: migraine
- थायरॉइड: thyroid
- मधुमेह व बीपी में सहायक उपचार: supportive care in diabetes and BP
- पुरानी बीमारियाँ: other long-standing illnesses

Diabetes and BP are worded as "supportive care" because the advertising rules in §13 are strict about them.

## Questions answered (29 Nov 2026)
1. Logo: create from scratch. ✅ Done, in `brand/`.
2. Jaipur address. ✅ Shop 11, Vinayak Complex, 7 No. Chauraha / Jagatpura Flyover Road, Jaipur 302017, phone 95096 36212.
3. Doctor available all 7 days. ✅
4. BHMS only for now. ✅
5. 3,000+ patients. ✅
6. Launch conditions. ✅ Chosen above.
7. "Hospital" for both branches. ✅

**Still open (not blocking):**
- Opening and closing times for each branch. If the doctor is at both branches every day, the website should say which hours he is at which branch.
- Google Maps link for the Jaipur branch.
- Domain name and hosting choice (Vercel Pro or Cloudflare Pages), needed at Phase 8.

## Original questions (kept for reference)
1. **Logo file:** the original SVG/AI/PDF, or the highest-resolution PNG you have. I'll redraw it as a clean SVG. The demo uses a stand-in.
2. **Jaipur branch:** exact address, Google Maps link, hours, phone. Is it the Jagatpura Vinayak Complex clinic?
3. **Weekly schedule:** which days the doctor is at Chomu and at Jaipur. Is there any other doctor (e.g. the "Dr. Sapna" seen on a Jagatpura listing)?
4. **Credentials to show:** BHMS only, or also NDDY/MBA? Which board issued Reg. No. 8427?
5. **Patient count** for the counter: a real figure.
6. **Top 8 conditions** for the homepage and disease pages.
7. **Name:** "Hospital" everywhere, or "Clinic" for Jaipur?
8. **Domain name and hosting:** Vercel Pro, or free Cloudflare Pages?
