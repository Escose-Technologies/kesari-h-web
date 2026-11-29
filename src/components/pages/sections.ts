// Sections still waiting for their real page (Phase 4). Remove an entry when its page is built.
export const pendingSections = [
  { slug: 'doctor', hi: 'डॉक्टर के बारे में', en: 'About the Doctor' },
  { slug: 'diseases', hi: 'इन समस्याओं में इलाज उपलब्ध है', en: 'Diseases We Treat' },
  { slug: 'gallery', hi: 'गैलरी', en: 'Gallery' },
  { slug: 'branches', hi: 'हमारी शाखाएँ', en: 'Our Branches' },
  { slug: 'reviews', hi: 'मरीज़ों की राय', en: 'Patient Reviews' },
  { slug: 'disclaimer', hi: 'अस्वीकरण और गोपनीयता', en: 'Disclaimer & Privacy' },
] as const;
