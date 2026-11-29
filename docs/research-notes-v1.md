# Kesari Homoeopathy — Website Plan

## 1. Context
- Client: **Dr. Dinesh Shyoran, BHMS** (also NDDY, MBA per Instagram bio). Friend of the owner of this project.
- Goal: a clinic website inspired by **hpathy.com**, but better: patient-first, fast, mobile-friendly, bilingual, and built for bookings.
- Constraint: **everything stays on the local machine.** No deploys, no third-party accounts, nothing pushed online until the client says so.

## 2. What we found about the clinic

Confirmed from the Google Business Profile:

| Item | Detail | Source |
|---|---|---|
| Name | **Kesari Homoeopathic Hospital** (केसरी होम्योपैथिक हॉस्पिटल, red Hindi signboard) | Google Business Profile |
| Main address | **Bharat Petroleum ke samne, Jaipur Road, Chomu, Rajasthan 303702** | Google Business Profile |
| Phone | **099837 42000** | Google Business Profile |
| WhatsApp | 9983742000, 9887063000 | Instagram |
| Hours | Open now, closes 7 PM (full weekly hours to confirm) | Google Business Profile |
| Rating | **4.9★ from 369 Google reviews** | Google Business Profile |
| Website | **None** (Google shows "Add website") | Google Business Profile |
| Doctor | Dr. Dinesh **Shyoran**, BHMS (also NDDY, MBA) | Instagram |
| Facebook | "Kesari homoeopathy \| Chomu", 770+ followers. Bio: "Experienced Homeopathy Doctor 🌿 holistic healing, chronic care, natural remedies" | Facebook |
| Instagram | @kesarihomoeopathic_, 2.7k+ followers | Instagram |
| Marketing seen | Kidney-stone treatment poster; Hindi newspaper coverage | Facebook, Justdial thumbnails |

Other listings found:
- **Jagatpura, Jaipur:** Justdial lists a Kesari Homoeopathic Clinic at 7 No. Chauraha, Vinayak Complex, Pratap Nagar. It is rated 4.9★ and open Mon 9:30 am–5 pm.
- **Aesthetic clinic site:** kesari-homeopathic.grexa.site is an aesthetic/laser clinic and names "Dr. Sapna". It's unclear whether it belongs to the same practice.

**Open questions for the doctor:**
- Is Jagatpura a second branch to show on the site?
- Is the aesthetic clinic (Dr. Sapna) related to this practice?
- What are the full weekly hours, including Sunday?
- What is his registration number?
- How many years of experience does he have?
- Does he offer online consultation or medicine courier?
- Is there a logo? The signboard uses red and white with Hindi text.

## 3. Reference analysis: hpathy.com
**What it is:** a global homeopathy *publication* for practitioners, not a clinic site.
- **Navigation:** Cases, Papers, Repertory, Interviews, Materia Medica, Philosophy, Research, Veterinary, Agro, plus an "Engage" menu (Audio, Video, Cartoons, Crosswords, Posology, eJournal, Ebooks, Diseases, Subscribe, Books, Academy).
- **Homepage:** a long stack of category blocks: Interviews, Materia Medica, newsletter, New Papers, Research, Clinical Cases, Featured, Agro, Veterinary, Organon, Case Quiz, Book Reviews, Explore More, and a donation appeal.
- **Diseases index:** a flat, date-sorted blog list, e.g. "Homeopathy for UTI", each with an author. There is no A–Z list, no body-system grouping and no search filter.
- **What's good and worth borrowing:**
  - Disease → remedy articles
  - Clinical case write-ups
  - Author bylines
  - Case quizzes
  - Free newsletter
  - Huge SEO footprint
- **Weaknesses we will avoid:**
  - Dated, text-heavy design with ads and iframes
  - Too many top-level sections
  - Disease pages are hard to browse
  - Written for homeopaths, not patients
  - No booking or WhatsApp
  - No local trust signals (doctor, clinic, reviews)
  - English only

**Our angle:** hpathy's *knowledge base* idea + a *local clinic conversion* site, in Hindi + English.

## 4. Sitemap
```
/                     Home
/about                Dr. Dinesh Shyoran — bio, qualifications, philosophy, clinic photos
/treatments           Conditions we treat (grouped by body system)
/treatments/[slug]    e.g. psoriasis, hair-fall, asthma, PCOD, infertility, piles, kidney-stone, migraine, child-health
/diseases             A–Z Disease Library (hpathy-style knowledge base, patient-friendly)
/diseases/[slug]      Overview · causes · symptoms · homoeopathic approach · diet & lifestyle · FAQ · CTA
/cases                Success stories / case studies (anonymised, with consent)
/blog                 Health articles, myths vs facts, seasonal tips
/remedies             Common remedies explained simply (light Materia Medica, educational only)
/consultation         Book appointment (in-clinic / online video) + WhatsApp
/testimonials         Reviews + video testimonials
/gallery              Clinic, events, health camps
/faq                  Homoeopathy FAQs (side effects, duration, diet restrictions, with allopathy?)
/contact              Map, address(es), hours, phone, WhatsApp
/hi/...               Hindi mirror of all pages
/privacy /disclaimer  Medical disclaimer is mandatory
```

## 5. Homepage blocks, in order
1. **Hero:** "Kesari Homoeopathy — Safe, Natural, Root-Cause Healing", a doctor photo, and **Book Appointment** and **WhatsApp** buttons.
2. **Trust bar:** 4.9★ rating, number of patients, years of experience, BHMS.
3. **Conditions grid:** 8–12 tiles (skin, hair, respiratory, digestive, women's health, child health, joints, lifestyle disorders).
4. **Meet the doctor:** short bio and a link to /about.
5. **How it works:** consult → detailed case-taking → personalised remedy → follow-up.
6. **Success stories carousel.**
7. **Testimonials:** Google review style.
8. **Disease Library search:** "Search 100+ conditions".
9. **Latest articles:** 3 cards.
10. **FAQ accordion.**
11. **Map + hours + contact.**
12. **Footer:** disclaimer and social links.

Sticky elements:
- WhatsApp button on every page.
- "Call / Book" bar on mobile.

## 6. Features
- **Appointment form:**
  - Fields: name, phone, age, condition, preferred date, clinic/online.
  - For the local build it saves to a local JSON/SQLite file and opens a pre-filled WhatsApp message (`wa.me` link). There is no external email service.
- **Disease Library:**
  - Filter by A–Z or body system.
  - Instant client-side search (Pagefind or Fuse.js, both local and with no server).
- **Bilingual:** English and Hindi, with a toggle.
- **Case studies:** structured fields (complaint, duration, treatment period, outcome, before/after photos with consent).
- **Patient education:** blog with tags, related posts and reading time.
- **SEO:**
  - Schema.org `MedicalClinic`, `Physician` and `FAQPage` markup.
  - Local keywords: "homeopathic doctor in Chomu", "homeopathy hospital Chomu Jaipur Road", plus Jagatpura if it is a branch; set up the Google Business Profile "Add website" link at launch.
  - Sitemap and Open Graph tags.
- **Performance and accessibility:** Lighthouse 90+, optimised images, WCAG AA contrast, large tap targets.
- **Compliance:**
  - Medical disclaimer.
  - No cure guarantees, following NCH/AYUSH advertising norms.
  - Patient consent for testimonials and photos.

## 7. Tech stack (develop locally, host on Vercel)
- **Hosting: Vercel**, using `@astrojs/vercel`.
  - Pages are static.
  - The booking form runs as one serverless function.
  - Vercel's local filesystem is read-only, so bookings can't go to a JSON file. They go to WhatsApp, plus either an email (Resend) or a Google Sheet. We pick one at launch.
  - Nothing is deployed until you approve.
- **Astro + Tailwind CSS + MDX content collections.**
  - Static output, very fast, and easy to host anywhere later.
  - Content lives as Markdown files, so the doctor can add articles easily.
- Content folders:
  - `src/content/diseases/`
  - `src/content/treatments/`
  - `src/content/cases/`
  - `src/content/blog/`
  - Each folder has `en/` and `hi/` subfolders.
- Search: Pagefind, which builds the index locally.
- Forms (local dev): log to console / local file, plus a WhatsApp deep link.
- Run with `npm run dev` on localhost only. Nothing is deployed.
- Optional later: Decap CMS (git-based, local) so the doctor can edit through a UI.

## 8. Visual design
- **Brand:**
  - "Kesari" means saffron, so the primary colour is saffron/kesari orange (#E8871E range).
  - Secondary is deep herbal green (#1F5E3B), on a warm cream background.
- **Fonts:** Mukta or Hind for Hindi and English; a serif such as Fraunces for headings.
- **Mood:** calm, trustworthy, natural. Real clinic and doctor photos, not stock images.
- **Logo:** placeholder wordmark until the client supplies one.

## 9. Phases
1. **Foundation:**
   - Astro project setup, design tokens and layout components.
   - Header and footer, Home, About, Contact.
2. **Clinic pages:**
   - Treatments (10 conditions), Consultation form, WhatsApp, FAQ, Testimonials, Gallery.
3. **Knowledge base:**
   - Disease Library template and the first 25 diseases.
   - Search and body-system filters.
   - Remedies (20).
4. **Content engine:**
   - Blog and case studies with templates and sample entries.
5. **Hindi:**
   - i18n routing and translation of the core pages.
6. **Polish:**
   - SEO schema, Lighthouse/accessibility audit, mobile QA.
   - Handover README on how to add content.

## 10. Verification
- `npm run build` succeeds, and `npm run preview` serves on localhost.
- Check pages at 375px and 1440px with Playwright screenshots.
- Test the appointment form: it writes a local record and the WhatsApp link opens with pre-filled text.
- Search returns results for "psoriasis" and "बाल झड़ना" (hair fall).
- Lighthouse scores 90+ on Home and a disease page.

## 11. Needed from the client
- Photos of the doctor and clinic.
- Logo, if any.
- Confirmed address(es) and hours.
- Phone and WhatsApp number.
- Registration number and years of experience.
- Real patient testimonials with consent.
- Priority condition list.
- Whether online consultation is offered.
