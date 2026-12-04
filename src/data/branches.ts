// Both branches. Cards, footer, directions popover, branch pages and schema all read from here.
export type Branch = {
  id: 'chomu' | 'jaipur';
  name: { hi: string; en: string };
  address: { hi: string; en: string };
  postal: { street: string; locality: string; region: string; postalCode: string };
  phone: string;
  phoneDisplay: string;
  maps: string;
  geo?: { lat: number; lng: number };
  /** Opening hours, same every day for now. null = still to confirm with the clinic. */
  hours: { opens: string | null; closes: string | null };
  /** Days the doctor is available. */
  doctorDays: 'all' | Array<'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'>;
  /** Where patients can read/write reviews for this branch. */
  reviews: { source: string; url: string };
};

export const branches: Branch[] = [
  {
    id: 'chomu',
    name: { hi: 'चौमूं शाखा', en: 'Chomu branch' },
    address: {
      hi: 'भारत पेट्रोलियम के सामने, राधा स्वामी बाग, जयपुर रोड, चौमूं, राजस्थान 303702',
      en: 'Opp. Bharat Petroleum, Radha Swami Bagh, Jaipur Road, Chomu, Rajasthan 303702',
    },
    postal: {
      street: 'Opp. Bharat Petroleum, Radha Swami Bagh, Jaipur Road',
      locality: 'Chomu',
      region: 'Rajasthan',
      postalCode: '303702',
    },
    phone: '+919983742000',
    phoneDisplay: '99837 42000',
    maps: 'https://maps.app.goo.gl/VjijaryoKfrB4hH48', // official share link from the clinic
    geo: { lat: 27.1465277, lng: 75.7288417 },
    hours: { opens: null, closes: '19:00' }, // TODO: confirm opening time
    doctorDays: 'all',
    reviews: { source: 'Google', url: 'https://maps.app.goo.gl/VjijaryoKfrB4hH48' },
  },
  {
    id: 'jaipur',
    name: { hi: 'जयपुर शाखा', en: 'Jaipur branch' },
    address: {
      hi: 'दुकान नं. 11, विनायक कॉम्प्लेक्स, 7 नं. चौराहा, जगतपुरा फ्लाईओवर रोड, जयपुर, राजस्थान 302017',
      en: 'Shop No. 11, Vinayak Complex, 7 No. Chauraha, Jagatpura Flyover Road, Jaipur, Rajasthan 302017',
    },
    postal: {
      street: 'Shop No. 11, Vinayak Complex, 7 No. Chauraha, Jagatpura Flyover Road',
      locality: 'Jaipur',
      region: 'Rajasthan',
      postalCode: '302017',
    },
    phone: '+919983742000', // same number for both branches
    phoneDisplay: '99837 42000',
    // TODO: replace with the branch's own Google Maps share link
    maps: 'https://www.google.com/maps/search/?api=1&query=Kesari+Homoeopathic+Vinayak+Complex+Jagatpura+Jaipur',
    hours: { opens: null, closes: null }, // TODO: confirm timings
    doctorDays: 'all',
    // TODO: switch to the branch's Google profile once it exists
    reviews: { source: 'Justdial', url: 'https://www.justdial.com/Jaipur/Kesari-Homoeopathic-Clinic-Near-7-Number-Bus-Stand-Pratap-Nagar/0141PX141-X141-200919200018-I2B8_BZDET' },
  },
];
