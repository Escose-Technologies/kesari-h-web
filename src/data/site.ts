// Single source of truth for clinic facts. Update here; every page, the footer and the schema follow.
export const site = {
  name: { hi: 'केसरी होम्योपैथिक हॉस्पिटल', en: 'Kesari Homoeopathic Hospital' },
  shortName: { hi: 'केसरी', en: 'Kesari' },
  doctor: {
    name: { hi: 'डॉ. दिनेश श्योराण', en: 'Dr. Dinesh Shyoran' },
    qualifications: 'BHMS',
  },
  regNo: '8427',
  yearsExperience: 15,
  patients: 3000,
  // Google rating of the Chomu profile. Refresh every few months.
  rating: { value: 4.9, count: 369, checked: '2026-11' },
  phone: { main: '+919983742000', mainDisplay: '99837 42000' },
  whatsapp: '919983742000',
  email: 'kesarihomoeopathy@gmail.com', // public on the Facebook page
  social: {
    instagram: 'https://www.instagram.com/kesarihomoeopathic_/',
    facebook: 'https://www.facebook.com/doctordinesh03',
  },
} as const;

export type Lang = 'hi' | 'en';

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
