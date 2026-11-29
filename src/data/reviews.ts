// Patient experiences shown on /reviews/. Add ONLY with the patient's written/WhatsApp consent.
// Use first name + place only (no full names, no photos of patients without separate consent).
// Wording: keep it in the patient's own words; don't add "cured"/"guaranteed".
export type Review = {
  lang: 'hi' | 'en';
  text: string;
  name: string;        // e.g. "सुनीता जी" / "Ramesh"
  place: string;       // e.g. "सामोद" / "Chomu"
  condition?: string;  // optional, e.g. "पथरी"
  source?: 'Google' | 'WhatsApp' | 'In person';
};

export const reviews: Review[] = [
  // Example (remove the // to publish):
  // { lang: 'hi', text: '…', name: 'सुनीता जी', place: 'सामोद', condition: 'पथरी', source: 'Google' },
];
