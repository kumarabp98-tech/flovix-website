export type Language = 'en' | 'kn';

export interface BilingualText {
  en: string;
  kn: string;
}

export interface ProductModel {
  id: 'model-1' | 'model-2';
  selectValue: string;
  kicker: BilingualText;
  title: BilingualText;
  flowSteps: BilingualText[];
  features: BilingualText[];
  boxLabel: BilingualText;
  boxPrice: string;
  completeLabel: BilingualText;
  completePrice: string;
  ctaLabel: BilingualText;
  featured: boolean;
}

export interface EngineeringAdvantage {
  index: string;
  title: BilingualText;
  description: BilingualText;
  specNote: BilingualText;
  featured?: boolean;
}

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  model: string;
  quote: BilingualText;
}

export interface BranchInfo {
  id: string;
  selectValue: string;
  selectLabel: string;
  name: BilingualText;
  subtitle: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  whatsappPrefill: string;
  isHeadOffice?: boolean;
}

export const ASSETS = {
  heroController: '/src/assets/images/hero_flovix_controller_1796706159219.jpg',
  internalComponents: '/src/assets/images/internal_industrial_components_1796706156149.jpg',
  floatSwitch: '/src/assets/images/float_switch_hardware_1796706153977.jpg',
  mysuruHome: '/src/assets/images/mysuru_home_automation_1796706158566.jpg',
} as const;

export const TRUST_PILLARS: { metric: string; label: BilingualText }[] = [
  {
    metric: '0 PCB',
    label: {
      en: 'Zero Motherboard (No Fragile PCB)',
      kn: 'ಮದರ್‌ಬೋರ್ಡ್ / PCB ಇಲ್ಲ',
    },
  },
  {
    metric: '5 Min',
    label: {
      en: 'All Standard Spare Parts Available',
      kn: 'ಎಲ್ಲಾ ಸ್ಪೇರ್ ಪಾರ್ಟ್ಸ್ ಲಭ್ಯ',
    },
  },
  {
    metric: '24V DC',
    label: {
      en: '100% Shock-Proof Tank Safety',
      kn: '100% ಶಾಕ್-ಪ್ರೂಫ್ (24V DC)',
    },
  },
  {
    metric: '1 Year',
    label: {
      en: 'Warranty & Direct Local Support',
      kn: '1 ವರ್ಷದ ವಾರಂಟಿ ಮತ್ತು ಸರ್ವಿಸ್',
    },
  },
];

export const MODELS: ProductModel[] = [
  {
    id: 'model-1',
    selectValue: 'Model 1: FLOVIX Sump-to-Tank',
    kicker: {
      en: 'Model 1 · No Borewell Homes',
      kn: 'ಮಾಡೆಲ್ 1 · ಕೇವಲ ಸಂಪ್ ಇರುವ ಮನೆಗಳಿಗೆ',
    },
    title: {
      en: 'FLOVIX Sump-to-Tank Controller',
      kn: 'FLOVIX ಸಂಪ್-ಟು-ಟ್ಯಾಂಕ್ ಕಂಟ್ರೋಲರ್',
    },
    flowSteps: [
      { en: 'Underground Sump', kn: 'ಕೆಳಗಿನ ಸಂಪ್' },
      { en: 'Automatic Motor', kn: 'ಆಟೋಮ್ಯಾಟಿಕ್ ಮೋಟಾರ್' },
      { en: 'Overhead Tank', kn: 'ಮೇಲಿನ ಟ್ಯಾಂಕ್' },
    ],
    features: [
      {
        en: 'Best for Corporation / Cauvery / Panchayat water sump homes',
        kn: 'ಕಾರ್ಪೊರೇಷನ್ / ಕಾವೇರಿ / ಪಂಚಾಯಿತಿ ನೀರಿನ ಸಂಪ್ ಇರುವ ಮನೆಗಳಿಗೆ ಉತ್ತಮ',
      },
      {
        en: 'Auto Motor ON when tank is low, Auto OFF when full',
        kn: 'ಟ್ಯಾಂಕ್ ಖಾಲಿಯಾದಾಗ ಆಟೋ ಆನ್, ತುಂಬಿದಾಗ ಆಟೋ ಆಫ್',
      },
      {
        en: 'Sump Dry-Run Protection (stops motor if sump is empty)',
        kn: 'ಸಂಪ್‌ನಲ್ಲಿ ನೀರಿಲ್ಲದಿದ್ದರೆ ಮೋಟಾರ್ ಆಟೋಮ್ಯಾಟಿಕ್ ಆಫ್ ಆಗುತ್ತದೆ',
      },
      {
        en: 'Zero Motherboard — Mean Well 24V SMPS + Plug-in Relay',
        kn: 'ಮದರ್‌ಬೋರ್ಡ್ ಇಲ್ಲ — Mean Well 24V SMPS + ಪ್ಲಗ್-ಇನ್ ರಿಲೇ',
      },
      {
        en: 'Manual / Bypass Switch + Tank, Sump & Pump LED Indicators',
        kn: 'ಮ್ಯಾನುಯಲ್ ಬೈಪಾಸ್ ಸ್ವಿಚ್ + ಟ್ಯಾಂಕ್, ಸಂಪ್, ಪಂಪ್ LED ಇಂಡಿಕೇಟರ್ಸ್',
      },
    ],
    boxLabel: {
      en: 'Controller Box + 2 Float Switches',
      kn: 'ಕಂಟ್ರೋಲರ್ ಬಾಕ್ಸ್ + 2 ಫ್ಲೋಟ್ ಸ್ವಿಚ್',
    },
    boxPrice: '₹3,500',
    completeLabel: {
      en: 'Complete Package (With Installation)',
      kn: 'ಇನ್‌ಸ್ಟಾಲೇಷನ್ ಸಹಿತ ಸಂಪೂರ್ಣ ಪ್ಯಾಕೇಜ್',
    },
    completePrice: '₹4,200',
    ctaLabel: {
      en: 'Select Model 1',
      kn: 'ಮಾಡೆಲ್ 1 ಆಯ್ಕೆ ಮಾಡಿ',
    },
    featured: false,
  },
  {
    id: 'model-2',
    selectValue: 'Model 2: FLOVIX Borewell + Sump + Tank Pro',
    kicker: {
      en: 'Model 2 · Full 2-Stage Automation',
      kn: 'ಮಾಡೆಲ್ 2 · ಬೋರ್‌ವೆಲ್ + ಸಂಪ್ + ಟ್ಯಾಂಕ್',
    },
    title: {
      en: 'FLOVIX Borewell + Sump + Tank Pro',
      kn: 'FLOVIX ಬೋರ್‌ವೆಲ್ + ಸಂಪ್ + ಟ್ಯಾಂಕ್ ಪ್ರೋ',
    },
    flowSteps: [
      { en: 'Borewell', kn: 'ಬೋರ್‌ವೆಲ್' },
      { en: 'Auto Fills Sump', kn: 'ಸಂಪ್ ತುಂಬುತ್ತದೆ' },
      { en: 'Auto Fills Overhead Tank', kn: 'ಮೇಲಿನ ಟ್ಯಾಂಕ್ ತುಂಬುತ್ತದೆ' },
    ],
    features: [
      {
        en: 'Stage 1: Auto starts Borewell when Sump is low & stops when full',
        kn: 'ಹಂತ 1: ಸಂಪ್ ಖಾಲಿಯಾದಾಗ ಬೋರ್‌ವೆಲ್ ಆಟೋ ಆನ್ ಆಗಿ ಸಂಪ್ ತುಂಬಿಸುತ್ತದೆ',
      },
      {
        en: 'Stage 2: Auto starts Sump Motor to fill Overhead Tank',
        kn: 'ಹಂತ 2: ಮೇಲಿನ ಟ್ಯಾಂಕ್ ಖಾಲಿಯಾದಾಗ ಸಂಪ್ ಮೋಟಾರ್ ಆಟೋ ಆನ್ ಆಗುತ್ತದೆ',
      },
      {
        en: 'Borewell Dry-Run & Voltage Protection for expensive motors',
        kn: 'ಬೋರ್‌ವೆಲ್ ಡ್ರೈ-ರನ್ ಮತ್ತು ವೋಲ್ಟೇಜ್ ಪ್ರೊಟೆಕ್ಷನ್ (ಮೋಟಾರ್ ಸುರಕ್ಷತೆ)',
      },
      {
        en: 'Zero Motherboard — Industrial Mean Well SMPS + Dual Relay',
        kn: 'ಮದರ್‌ಬೋರ್ಡ್ ಇಲ್ಲ — ಇಂಡಸ್ಟ್ರಿಯಲ್ Mean Well SMPS + ಡ್ಯುಯಲ್ ರಿಲೇ',
      },
      {
        en: 'Separate Manual Bypass Switch + 1-Year Warranty',
        kn: 'ಪ್ರತ್ಯೇಕ ಮ್ಯಾನುಯಲ್ ಬೈಪಾಸ್ ಸ್ವಿಚ್ + 1 ವರ್ಷದ ವಾರಂಟಿ',
      },
    ],
    boxLabel: {
      en: 'Controller Box + Float Switches',
      kn: 'ಕಂಟ್ರೋಲರ್ ಬಾಕ್ಸ್ + ಫ್ಲೋಟ್ ಸ್ವಿಚ್‌ಗಳು',
    },
    boxPrice: '₹5,800',
    completeLabel: {
      en: 'Complete Package (With Installation)',
      kn: 'ಇನ್‌ಸ್ಟಾಲೇಷನ್ ಸಹಿತ ಸಂಪೂರ್ಣ ಪ್ಯಾಕೇಜ್',
    },
    completePrice: '₹6,500',
    ctaLabel: {
      en: 'Select Model 2',
      kn: 'ಮಾಡೆಲ್ 2 ಆಯ್ಕೆ ಮಾಡಿ',
    },
    featured: true,
  },
];

export const ENGINEERING_ADVANTAGES: EngineeringAdvantage[] = [
  {
    index: '01',
    title: {
      en: 'No Motherboard / No Fragile PCB',
      kn: 'ಯಾವುದೇ ಮದರ್‌ಬೋರ್ಡ್ (PCB) ಇಲ್ಲ',
    },
    description: {
      en: 'Zero delicate electronic circuit boards. Every component is independent and industrial-grade, so one voltage spike or small fault never ruins the entire unit.',
      kn: 'ಬೇಗ ಸುಟ್ಟುಹೋಗುವ ಯಾವುದೇ ಮದರ್‌ಬೋರ್ಡ್ ಇದರಲ್ಲಿ ಇಲ್ಲ. ಪ್ರತಿಯೊಂದು ಬಿಡಿಭಾಗವೂ ಪ್ರತ್ಯೇಕವಾಗಿದ್ದು, ಒಂದು ಭಾಗ ಹಾಳಾದರೂ ಪೂರ್ತಿ ಯೂನಿಟ್ ಹಾಳಾಗುವುದಿಲ್ಲ.',
    },
    specNote: {
      en: 'Modular DIN-rail architecture',
      kn: 'ಮಾಡ್ಯುಲರ್ DIN-ರೈಲ್ ವಿನ್ಯಾಸ',
    },
    featured: true,
  },
  {
    index: '02',
    title: {
      en: 'All Spare Parts & 5-Min Easy Repair',
      kn: 'ಎಲ್ಲಾ ಸ್ಪೇರ್ ಪಾರ್ಟ್ಸ್ ಲಭ್ಯ & ಸುಲಭ ರಿಪೇರಿ',
    },
    description: {
      en: 'Uses standard plug-in relay, external glass fuse, and screw-terminal switches. Zero soldering needed — any local electrician (or you) can restore it in 5 minutes.',
      kn: 'ಪ್ಲಗ್-ಇನ್ ರಿಲೇ, ಹೊರಗಿನ ಫ್ಯೂಸ್ ಮತ್ತು ಸ್ಕ್ರೂ ಸ್ವಿಚ್‌ಗಳಿವೆ. ಸಾಲ್ಡರಿಂಗ್ ಅಗತ್ಯವಿಲ್ಲ — ಯಾವುದೇ ಲೋಕಲ್ ಎಲೆಕ್ಟ್ರಿಷಿಯನ್ 5 ನಿಮಿಷದಲ್ಲಿ ಸುಲಭವಾಗಿ ರೆಡಿ ಮಾಡಬಹುದು.',
    },
    specNote: {
      en: 'Zero soldering · Plug-in sockets',
      kn: 'ಸಾಲ್ಡರಿಂಗ್ ಇಲ್ಲ · ಪ್ಲಗ್-ಇನ್ ಸಾಕೆಟ್',
    },
    featured: true,
  },
  {
    index: '03',
    title: {
      en: '100% Shock-Proof (24V DC Safety)',
      kn: '100% ಶಾಕ್-ಪ್ರೂಫ್ (24V DC ಸುರಕ್ಷತೆ)',
    },
    description: {
      en: 'Powered by world-class Mean Well 24V SMPS. Zero 230V AC current ever enters your overhead tank or underground sump — completely safe for your family.',
      kn: 'ಅತ್ಯುತ್ತಮ Mean Well 24V SMPS ಬಳಸಲಾಗಿದೆ. ನೀರಿನ ಟ್ಯಾಂಕ್ ಅಥವಾ ಸಂಪ್‌ನಲ್ಲಿ ಯಾವುದೇ 230V ಕರೆಂಟ್ ಇರುವುದಿಲ್ಲ — ಮನೆಗೆ ಸಂಪೂರ್ಣ ಸುರಕ್ಷಿತ.',
    },
    specNote: {
      en: 'Mean Well 24V DC isolated supply',
      kn: 'Mean Well 24V DC ಸುರಕ್ಷಿತ ಪವರ್',
    },
  },
  {
    index: '04',
    title: {
      en: 'Hard-Water Proof Float Switches',
      kn: 'ಗಡಸು ನೀರಿನ ಉಪ್ಪು ಕಟ್ಟುವ ಸಮಸ್ಯೆ ಇಲ್ಲ',
    },
    description: {
      en: 'Normal steel probes fail in 4–6 months due to borewell salt scaling. Our sealed rubber-cable float switches operate smoothly for years without cleaning.',
      kn: 'ಸ್ಟೀಲ್ ಸೆನ್ಸಾರ್‌ಗಳಿಗೆ ಬೋರ್‌ವೆಲ್ ಉಪ್ಪು ಕಟ್ಟಿ 6 ತಿಂಗಳಲ್ಲಿ ಕೆಲಸ ನಿಲ್ಲಿಸುತ್ತವೆ. ನಮ್ಮ ರಬ್ಬರ್-ಕೇಬಲ್ ಫ್ಲೋಟ್ ಸ್ವಿಚ್‌ಗಳು ವರ್ಷಗಳ ಕಾಲ ತಲೆನೋವಿಲ್ಲದೆ ನಡೆಯುತ್ತವೆ.',
    },
    specNote: {
      en: 'Sealed waterproof polypropylene + counterweight',
      kn: 'ಸೀಲ್ಡ್ ವಾಟರ್‌ಪ್ರೂಫ್ ರಬ್ಬರ್ ಕೇಬಲ್',
    },
  },
  {
    index: '05',
    title: {
      en: 'In-Built Heavy-Duty Manual Bypass',
      kn: 'ಇನ್-ಬಿಲ್ಟ್ ಮ್ಯಾನುಯಲ್ ಬೈಪಾಸ್ ಸ್ವಿಚ್',
    },
    description: {
      en: 'Heavy-duty Polymech toggle switch lets you run your motor directly in Manual mode anytime, even during maintenance or sensor checks.',
      kn: 'ಹೆವಿ-ಡ್ಯೂಟಿ Polymech ಸ್ವಿಚ್ ಇರುವುದರಿಂದ ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ಅಥವಾ ಮೆಂಟೇನೆನ್ಸ್ ಸಮಯದಲ್ಲಿ ಮೋಟಾರ್ ಅನ್ನು ನೇರವಾಗಿ ಮ್ಯಾನುಯಲ್ ಮೋಡ್‌ನಲ್ಲಿ ನಡೆಸಬಹುದು.',
    },
    specNote: {
      en: 'Polymech heavy-duty mechanical toggle',
      kn: 'Polymech ಹೆವಿ-ಡ್ಯೂಟಿ ಟಾಗಲ್ ಸ್ವಿಚ್',
    },
  },
  {
    index: '06',
    title: {
      en: 'Made by Mysuru Kannadiga Team',
      kn: 'ಮೈಸೂರು ಕನ್ನಡಿಗರಿಂದ ತಯಾರಿಕೆ ಮತ್ತು ಅಸೆಂಬ್ಲಿ',
    },
    description: {
      en: 'Locally manufactured and assembled in Hootagalli, Mysuru with 1-year warranty, ready spare parts stock, and fast direct service across Karnataka.',
      kn: 'ಮೈಸೂರಿನ ಹೂಟಗಳ್ಳಿಯಲ್ಲಿ ಕನ್ನಡಿಗರಿಂದಲೇ ತಯಾರಿಕೆ ಮತ್ತು ಅಸೆಂಬ್ಲಿ. 1 ವರ್ಷದ ವಾರಂಟಿ, ರೆಡಿ ಸ್ಪೇರ್ ಪಾರ್ಟ್ಸ್ ಮತ್ತು ತ್ವರಿತ ಲೋಕಲ್ ಸರ್ವಿಸ್ ಲಭ್ಯ.',
    },
    specNote: {
      en: 'Hootagalli, Mysuru · Direct factory support',
      kn: 'ಹೂಟಗಳ್ಳಿ, ಮೈಸೂರು · ನೇರ ಫ್ಯಾಕ್ಟರಿ ಸಪೋರ್ಟ್',
    },
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'ramesh',
    name: 'Ramesh Gowda',
    location: 'Vijayanagar, Mysuru',
    model: 'Model 1 (Sump-to-Tank)',
    quote: {
      en: 'Earlier I bought a ₹1,400 online controller and its PCB burnt in 5 months. FLOVIX has no motherboard, pure industrial parts, and the Hootagalli team installed it very neatly. Totally worth the money.',
      kn: 'ಮೊದಲು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ₹1,400 ಕ್ಕೆ ತೆಗೆದುಕೊಂಡ ಬೋರ್ಡ್ 5 ತಿಂಗಳಲ್ಲಿ ಸುಟ್ಟುಹೋಯಿತು. FLOVIX ನಲ್ಲಿ ಮದರ್‌ಬೋರ್ಡ್ ಇಲ್ಲ, ಎಲ್ಲಾ ಇಂಡಸ್ಟ್ರಿಯಲ್ ಪಾರ್ಟ್ಸ್ ಇವೆ. ಹೂಟಗಳ್ಳಿ ಟೀಮ್ ತುಂಬಾ ನೀಟ್ ಆಗಿ ಫಿಟ್ ಮಾಡಿಕೊಟ್ಟರು. ಕೊಟ್ಟ ಹಣಕ್ಕೆ ಸಂಪೂರ್ಣ ನ್ಯಾಯ!',
    },
  },
  {
    id: 'manjunath',
    name: 'Manjunath H.S.',
    location: 'Salagame Road, Hassan',
    model: 'Model 2 (Borewell + Sump + Tank)',
    quote: {
      en: 'Our house has both Borewell and Sump. Earlier we had to wake up early to switch ON borewell and again switch ON sump motor. Now FLOVIX Model 2 handles both automatically without overflow.',
      kn: 'ನಮ್ಮ ಮನೆಯಲ್ಲಿ ಬೋರ್‌ವೆಲ್ ಮತ್ತು ಸಂಪ್ ಎರಡೂ ಇದೆ. ಮೊದಲು ಬೆಳಿಗ್ಗೆ ಎದ್ದು ಎರಡೆರಡು ಮೋಟಾರ್ ಆನ್/ಆಫ್ ಮಾಡಬೇಕಿತ್ತು. ಈಗ FLOVIX ಮಾಡೆಲ್ 2 ಹಾಕಿಸಿದ ಮೇಲೆ ಬೋರ್‌ವೆಲ್ ಇಂದ ಸಂಪ್, ಸಂಪ್ ಇಂದ ಟ್ಯಾಂಕ್ ಎಲ್ಲಾ ಆಟೋಮ್ಯಾಟಿಕ್ ಆಗಿದೆ.',
    },
  },
  {
    id: 'suresh',
    name: 'Suresh Babu',
    location: 'Nagarbhavi, Bengaluru',
    model: 'Model 1 (Sump-to-Tank)',
    quote: {
      en: 'Best part is safety and easy service. Because it runs on 24V DC with float switches, there is zero shock risk and no borewell salt issue. Manual bypass switch is also very useful.',
      kn: 'ನನಗೆ ತುಂಬಾ ಇಷ್ಟವಾಗಿದ್ದು ಇದರ 24V ಶಾಕ್-ಪ್ರೂಫ್ ಸುರಕ್ಷತೆ ಮತ್ತು ಸುಲಭ ರಿಪೇರಿ. ಬೋರ್‌ವೆಲ್ ಉಪ್ಪು ನೀರಿನ ಸಮಸ್ಯೆ ಇಲ್ಲ, ಮ್ಯಾನುಯಲ್ ಬೈಪಾಸ್ ಸ್ವಿಚ್ ಕೂಡ ತುಂಬಾ ಉಪಯುಕ್ತವಾಗಿದೆ.',
    },
  },
  {
    id: 'kavitha',
    name: 'Kavitha Prakash',
    location: 'Hootagalli, Mysuru',
    model: 'Model 2 (Borewell + Sump + Tank)',
    quote: {
      en: 'Very happy to support a Mysuru Kannadiga product with such high build quality. Mean Well power supply and plug-in relay give great peace of mind. Highly recommended.',
      kn: 'ಮೈಸೂರು ಕನ್ನಡಿಗರು ಇಷ್ಟು ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಪ್ರಾಡಕ್ಟ್ ಮಾಡಿರುವುದು ಖುಷಿ ತಂದಿದೆ. Mean Well ಪವರ್ ಸಪ್ಲೈ ಮತ್ತು ಪ್ಲಗ್-ಇನ್ ರಿಲೇ ಇರುವುದರಿಂದ ವರ್ಷಗಳ ಕಾಲ ತಲೆನೋವಿಲ್ಲ. ಎಲ್ಲರಿಗೂ ಶಿಫಾರಸು ಮಾಡುತ್ತೇನೆ!',
    },
  },
];

export const BRANCHES: BranchInfo[] = [
  {
    id: 'mysuru',
    selectValue: '917996314224|Mysuru (Head Office)',
    selectLabel: 'Mysuru — Hootagalli Head Office (7996314224)',
    name: {
      en: 'Mysuru (Head Office)',
      kn: 'ಮೈಸೂರು (ಹೆಡ್ ಆಫೀಸ್)',
    },
    subtitle: 'Hootagalli, Mysuru · ಹೂಟಗಳ್ಳಿ, ಮೈಸೂರು',
    phoneDisplay: '+91 79963 14224',
    phoneHref: 'tel:+917996314224',
    whatsappNumber: '917996314224',
    whatsappPrefill:
      'Hello FLOVIX Mysuru Head Office, I want details about Water Level Controller.',
    isHeadOffice: true,
  },
  {
    id: 'bengaluru',
    selectValue: '918884044448|Bengaluru',
    selectLabel: 'Bengaluru Branch (8884044448)',
    name: {
      en: 'Bengaluru Branch',
      kn: 'ಬೆಂಗಳೂರು ಬ್ರಾಂಚ್',
    },
    subtitle: 'Sales & Installation · ಬೆಂಗಳೂರು',
    phoneDisplay: '+91 88840 44448',
    phoneHref: 'tel:+918884044448',
    whatsappNumber: '918884044448',
    whatsappPrefill:
      'Hello FLOVIX Bengaluru, I want details about Water Level Controller.',
  },
  {
    id: 'hassan',
    selectValue: '919008201036|Hassan',
    selectLabel: 'Hassan Branch (9008201036)',
    name: {
      en: 'Hassan Branch',
      kn: 'ಹಾಸನ ಬ್ರಾಂಚ್',
    },
    subtitle: 'Sales & Installation · ಹಾಸನ',
    phoneDisplay: '+91 90082 01036',
    phoneHref: 'tel:+919008201036',
    whatsappNumber: '919008201036',
    whatsappPrefill:
      'Hello FLOVIX Hassan, I want details about Water Level Controller.',
  },
];

export const OTHER_BRANCH_OPTION = {
  selectValue: '917996314224|Other Karnataka',
  selectLabel: {
    en: 'Other Karnataka District (Direct Mysuru HQ)',
    kn: 'ಇತರೆ ಕರ್ನಾಟಕ ಜಿಲ್ಲೆ (ಮೈಸೂರು ಹೆಡ್ ಆಫೀಸ್)',
  },
};

export function t(text: BilingualText, lang: Language): string {
  return text[lang];
}
