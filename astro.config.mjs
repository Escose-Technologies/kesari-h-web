// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Mukta is self-hosted from @fontsource/mukta (no Google Fonts request at runtime).
// Only two weights ship (400 body, 700 headings/buttons): each Devanagari weight is ~100 KB.
const FILES = './src/assets/fonts/mukta'; // hint-stripped copies of @fontsource/mukta (see src/assets/fonts/README.md)
const DEVANAGARI = 'U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+20A8,U+20B9,U+20F0,U+25CC,U+A830-A839,U+A8E0-A8FF,U+11B00-11B09';
const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const variant = (/** @type {'devanagari'|'latin'} */ subset, /** @type {400|700} */ weight) => ({
  src: [`${FILES}-${subset}-${weight}.woff2`],
  weight,
  style: /** @type {const} */ ('normal'),
  unicodeRange: /** @type {[string]} */ ([subset === 'devanagari' ? DEVANAGARI : LATIN]),
});

// Site URL: set SITE_URL (e.g. https://kesarihomoeopathy.in) in Vercel once the real domain is connected.
// Until then the Vercel production URL is used and pages are marked noindex (not shown in Google).
const SITE_URL = process.env.SITE_URL;
const VERCEL_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = SITE_URL || (VERCEL_URL ? `https://${VERCEL_URL}` : 'https://kesarihomoeopathy.in');
const INDEXABLE = Boolean(SITE_URL);

export default defineConfig({
  site,
  vite: { define: { __INDEXABLE__: JSON.stringify(INDEXABLE) } },
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'hi',
    locales: ['hi', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({ i18n: { defaultLocale: 'hi', locales: { hi: 'hi-IN', en: 'en-IN' } } }),
  ],
  build: { inlineStylesheets: 'always' },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Mukta',
      cssVariable: '--font-mukta',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          variant('devanagari', 400), variant('latin', 400),
          variant('devanagari', 700), variant('latin', 700),
        ],
      },
    },
  ],
  server: { host: '127.0.0.1', port: 4322 },
  devToolbar: { enabled: false },
});
