// Conditions shown on the homepage and the Diseases page. Slugs are reused for /diseases/<slug>/ pages.
// Wording rule (PLAN.md §13): "treatment available" — never "cure", "guarantee" or "100%".
export type ConditionIcon =
  | 'kidney' | 'skin' | 'hair' | 'lungs' | 'stomach' | 'female' | 'heart' | 'joint';

export type Condition = {
  slug: string;
  icon: ConditionIcon;
  name: { hi: string; en: string };
  covers: { hi: string; en: string };
};

export const conditions: Condition[] = [
  { slug: 'kidney-stone', icon: 'kidney',
    name: { hi: 'पथरी', en: 'Kidney stones' },
    covers: { hi: 'गुर्दे, मूत्रनली व मूत्राशय की पथरी', en: 'Kidney, ureter and bladder stones' } },
  { slug: 'skin', icon: 'skin',
    name: { hi: 'चर्म रोग', en: 'Skin problems' },
    covers: { hi: 'सोरायसिस, एक्ज़िमा, मुँहासे, सफ़ेद दाग', en: 'Psoriasis, eczema, acne, vitiligo' } },
  { slug: 'hair-fall', icon: 'hair',
    name: { hi: 'बाल झड़ना', en: 'Hair fall' },
    covers: { hi: 'बाल झड़ना, रूसी, गंजापन', en: 'Hair fall, dandruff, alopecia' } },
  { slug: 'asthma-allergy', icon: 'lungs',
    name: { hi: 'दमा व एलर्जी', en: 'Asthma & allergy' },
    covers: { hi: 'दमा, एलर्जिक खाँसी, साइनस', en: 'Asthma, allergic cough, sinus' } },
  { slug: 'stomach', icon: 'stomach',
    name: { hi: 'पेट रोग', en: 'Stomach problems' },
    covers: { hi: 'एसिडिटी, गैस, कब्ज़, बवासीर', en: 'Acidity, gas, constipation, piles' } },
  { slug: 'womens-health', icon: 'female',
    name: { hi: 'महिला रोग', en: "Women's health" },
    covers: { hi: 'PCOD, अनियमित माहवारी, थायरॉइड', en: 'PCOD, irregular periods, thyroid' } },
  { slug: 'infertility', icon: 'heart',
    name: { hi: 'निःसंतानता', en: 'Infertility' },
    covers: { hi: 'पुरुष व महिला निःसंतानता', en: 'Male and female infertility' } },
  { slug: 'joint-pain', icon: 'joint',
    name: { hi: 'जोड़ों का दर्द', en: 'Joint pain' },
    covers: { hi: 'गठिया, यूरिक एसिड, कमर व गर्दन दर्द', en: 'Arthritis, gout, back and neck pain' } },
];
