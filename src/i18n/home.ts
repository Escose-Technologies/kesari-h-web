// Homepage copy, Hindi + English. Wording follows PLAN.md §9 and §13 (no cure/guarantee claims).
import { site } from '../data/site';

const y = site.yearsExperience;

export const home = {
  hi: {
    title: 'केसरी होम्योपैथिक हॉस्पिटल – चौमूं व जयपुर | डॉ. दिनेश श्योराण',
    description: `चौमूं और जयपुर में केसरी होम्योपैथिक हॉस्पिटल। डॉ. दिनेश श्योराण (BHMS), ${y}+ वर्षों का अनुभव। पथरी, चर्म रोग, बाल झड़ना, दमा, पेट व महिला रोगों में होम्योपैथिक इलाज। कॉल करें 99837 42000।`,
    hero: {
      h1: 'पुरानी बीमारियों का सुरक्षित होम्योपैथिक इलाज',
      sub: `${y}+ वर्षों का अनुभव, चौमूं और जयपुर में`,
      tagline: 'प्राकृतिक उपचार, व्यक्तिगत देखभाल',
    },
    stats: {
      label: 'हमारे बारे में मुख्य बातें',
      years: 'वर्षों का अनुभव',
      patients: 'मरीज़ों का भरोसा',
      branches: 'शाखाएँ, चौमूं और जयपुर',
      rating: `Google रेटिंग (${site.rating.count} समीक्षाएँ)`,
    },
    conditions: {
      h2: 'इन समस्याओं में इलाज उपलब्ध है',
      intro: 'लंबे समय से चली आ रही और बार-बार लौटने वाली तकलीफ़ों के लिए लोग होम्योपैथी चुनते हैं। अपनी समस्या चुनें और उसके बारे में जानें।',
      all: 'सभी बीमारियाँ देखें',
    },
    doctor: {
      h2: 'डॉ. दिनेश श्योराण से मिलिए',
      p1: `डॉ. दिनेश श्योराण (BHMS) ${y} वर्षों से अधिक समय से होम्योपैथिक चिकित्सा कर रहे हैं। पहली मुलाक़ात में वे आपकी पूरी जानकारी लेते हैं: लक्षण, नींद, भूख, स्वभाव और परिवार का इतिहास। उसके बाद आपके लिए दवा चुनी जाती है।`,
      p2: 'चौमूं और जयपुर, दोनों शाखाओं में सप्ताह के सातों दिन।',
      cta: 'डॉक्टर के बारे में और जानें',
    },
    steps: {
      h2: 'इलाज कैसे होता है',
      items: [
        { t: 'कॉल या WhatsApp करें', d: 'अपनी समस्या बताएँ और मिलने का समय तय करें।' },
        { t: 'पूरी जाँच और बातचीत', d: 'डॉक्टर विस्तार से आपकी केस-हिस्ट्री लेते हैं। पुरानी रिपोर्ट और दवाइयाँ साथ लाएँ।' },
        { t: 'आपके लिए दवा और फ़ॉलो-अप', d: 'आपकी जानकारी के आधार पर चुनी गई दवा, खान-पान की सलाह और नियमित फ़ॉलो-अप।' },
      ],
    },
    branches: {
      h2: 'हमारी शाखाएँ',
      intro: 'दोनों शाखाओं में सप्ताह के सातों दिन परामर्श उपलब्ध है।',
      doctor: 'डॉक्टर: सातों दिन उपलब्ध',
      hours: 'समय',
    },
    gallery: { h2: 'हॉस्पिटल की झलक', all: 'पूरी गैलरी देखें' },
    reviews: {
      h2: 'मरीज़ों का भरोसा',
      text: `चौमूं शाखा को Google पर ${site.rating.count} मरीज़ों ने औसतन ${site.rating.value} स्टार दिए हैं।`,
      cta: 'Google पर समीक्षाएँ पढ़ें',
      outOf: `5 में से ${site.rating.value}`,
    },
    final: {
      h2: 'आज ही परामर्श के लिए संपर्क करें',
      p: 'सप्ताह के सातों दिन, चौमूं और जयपुर में।',
    },
  },
  en: {
    title: 'Kesari Homoeopathic Hospital – Homeopathy Doctor in Chomu & Jaipur',
    description: `Kesari Homoeopathic Hospital in Chomu and Jaipur. Dr. Dinesh Shyoran (BHMS), ${y}+ years of experience. Homoeopathic treatment for kidney stones, skin, hair fall, asthma, stomach and women's health. Call 99837 42000.`,
    hero: {
      h1: 'Safe homoeopathic treatment for long-standing illnesses',
      sub: `${y}+ years of care in Chomu and Jaipur`,
      tagline: 'Natural remedies, personal care',
    },
    stats: {
      label: 'Key facts',
      years: 'years of experience',
      patients: 'patients have trusted us',
      branches: 'branches, Chomu and Jaipur',
      rating: `Google rating (${site.rating.count} reviews)`,
    },
    conditions: {
      h2: 'Treatment available for',
      intro: 'People often choose homoeopathy for long-standing problems that keep coming back. Pick a condition to learn more about it.',
      all: 'See all conditions',
    },
    doctor: {
      h2: 'Meet Dr. Dinesh Shyoran',
      p1: `Dr. Dinesh Shyoran (BHMS) has practised homoeopathy for more than ${y} years. At the first visit he takes a full history: your symptoms, sleep, appetite, temperament and family history. Your medicine is chosen after that.`,
      p2: 'Available all 7 days, at both the Chomu and Jaipur branches.',
      cta: 'More about the doctor',
    },
    steps: {
      h2: 'How treatment works',
      items: [
        { t: 'Call or WhatsApp', d: 'Tell us your problem and fix a time to visit.' },
        { t: 'Detailed consultation', d: 'The doctor takes your full case history. Bring old reports and medicines.' },
        { t: 'Your medicine and follow-ups', d: 'A remedy chosen for you, with diet advice and regular follow-ups.' },
      ],
    },
    branches: {
      h2: 'Our branches',
      intro: 'Consultations are available all 7 days at both branches.',
      doctor: 'Doctor available all 7 days',
      hours: 'Hours',
    },
    gallery: { h2: 'Inside the hospital', all: 'See the full gallery' },
    reviews: {
      h2: 'What patients say',
      text: `${site.rating.count} patients have rated the Chomu branch ${site.rating.value} stars on average on Google.`,
      cta: 'Read reviews on Google',
      outOf: `${site.rating.value} out of 5`,
    },
    final: {
      h2: 'Call or WhatsApp us today',
      p: 'All 7 days, in Chomu and Jaipur.',
    },
  },
} as const;
