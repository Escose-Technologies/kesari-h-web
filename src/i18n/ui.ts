import type { Lang } from '../data/site';

// Small interface strings. Page body copy lives in the pages / Markdown, not here.
export const ui = {
  hi: {
    'nav.home': 'होम',
    'nav.doctor': 'डॉक्टर',
    'nav.diseases': 'बीमारियाँ',
    'nav.gallery': 'गैलरी',
    'nav.branches': 'शाखाएँ',
    'nav.reviews': 'समीक्षाएँ',
    'nav.menu': 'मुख्य मेनू',
    'lang.switch': 'English',
    'lang.switchShort': 'EN',
    'lang.switchLabel': 'Read this page in English',
    'cta.call': 'कॉल करें',
    'cta.callShort': 'कॉल',
    'cta.whatsapp': 'WhatsApp',
    'cta.directions': 'रास्ता',
    'cta.directionsFull': 'रास्ता देखें',
    'dir.title': 'किस शाखा का रास्ता देखना है?',
    'dir.close': 'बंद करें',
    'wa.message': 'नमस्ते डॉक्टर साहब, मुझे परामर्श के लिए जानकारी चाहिए।',
    'contact.label': 'संपर्क',
    'footer.reg': 'पंजीकरण सं.',
    'footer.hours': 'समय',
    'footer.daily': 'सोमवार – रविवार',
    'footer.hoursTbc': 'समय की पुष्टि जल्द',
    'footer.until': 'तक',
    'footer.disclaimer': 'इस वेबसाइट की जानकारी केवल शिक्षा के लिए है। इलाज शुरू करने से पहले डॉक्टर से परामर्श लें।',
    'footer.legal': 'अस्वीकरण और गोपनीयता',
    'skip': 'सीधे मुख्य सामग्री पर जाएँ',
    'home.label': 'होम पेज',
  },
  en: {
    'nav.home': 'Home',
    'nav.doctor': 'Doctor',
    'nav.diseases': 'Diseases',
    'nav.gallery': 'Gallery',
    'nav.branches': 'Branches',
    'nav.reviews': 'Reviews',
    'nav.menu': 'Main menu',
    'lang.switch': 'हिंदी',
    'lang.switchShort': 'हिं',
    'lang.switchLabel': 'यह पेज हिंदी में पढ़ें',
    'cta.call': 'Call',
    'cta.callShort': 'Call',
    'cta.whatsapp': 'WhatsApp',
    'cta.directions': 'Directions',
    'cta.directionsFull': 'Get directions',
    'dir.title': 'Directions to which branch?',
    'dir.close': 'Close',
    'wa.message': 'Hello Doctor, I would like information about a consultation.',
    'contact.label': 'Contact',
    'footer.reg': 'Reg. No.',
    'footer.hours': 'Hours',
    'footer.daily': 'Monday – Sunday',
    'footer.hoursTbc': 'Timings to be confirmed',
    'footer.until': 'until',
    'footer.disclaimer': 'Information on this website is for education only. Please consult a doctor before starting any treatment.',
    'footer.legal': 'Disclaimer & privacy',
    'skip': 'Skip to main content',
    'home.label': 'Home page',
  },
} as const;

export type UiKey = keyof (typeof ui)['hi'];

export const t = (lang: Lang) => (key: UiKey) => ui[lang][key];

/** Path prefix for a language ('' for Hindi at the root, '/en' for English). */
export const prefix = (lang: Lang) => (lang === 'hi' ? '' : '/en');

/** Same page in the other language. */
export const alternatePath = (pathname: string, lang: Lang) =>
  lang === 'hi' ? `/en${pathname}` : pathname.replace(/^\/en(?=\/|$)/, '') || '/';

/** Format 24h "19:00" as "7:00 PM" / "शाम 7:00". */
export const formatTime = (hhmm: string, lang: Lang) => {
  const [h, m] = hhmm.split(':').map(Number);
  const h12 = ((h + 11) % 12) + 1;
  const mm = String(m).padStart(2, '0');
  if (lang === 'en') return `${h12}:${mm} ${h < 12 ? 'AM' : 'PM'}`;
  const part = h < 12 ? 'सुबह' : h < 16 ? 'दोपहर' : h < 20 ? 'शाम' : 'रात';
  return `${part} ${h12}:${mm}`;
};

/** Human-readable opening hours for a branch, e.g. "शाम 7:00 तक" or "9:30 AM – 7:00 PM". */
export const branchHours = (hours: { opens: string | null; closes: string | null }, lang: Lang) => {
  const tr = t(lang);
  const { opens, closes } = hours;
  if (opens && closes) return `${formatTime(opens, lang)} – ${formatTime(closes, lang)}`;
  if (closes) return lang === 'hi' ? `${formatTime(closes, lang)} ${tr('footer.until')}` : `${tr('footer.until')} ${formatTime(closes, lang)}`;
  return tr('footer.hoursTbc');
};
