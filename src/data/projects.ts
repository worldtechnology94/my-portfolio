import sizes from './media.json';
import { media, paper } from './site';

export type Shot = { src: string; width: number; height: number };
export type Project = {
  id: keyof typeof sizes;
  name: string;
  tagline: string;
  about: string;
  platform: string;
  cover: number[]; // 1-based screenshot numbers shown on the page
  features: { title: string; text: string }[];
  engineering: string[];
  stack: string[];
  links?: { label: string; href: string }[];
};

export const shots = (id: Project['id']): Shot[] =>
  sizes[id].map(([width, height], i) => ({ src: media(`${id}/${i + 1}.webp`), width, height }));

export const apps: Project[] = [
  {
    id: 'foodiepal',
    name: 'FoodiePal',
    tagline: 'Photograph a meal, or just say what you ate, and see its nutrition.',
    about:
      'FoodiePal brings food recognition, barcode scanning, voice logging and a community into one nutrition and meal-planning app, so eating well becomes easier to track and easier to keep up.',
    platform: 'iOS and Android',
    cover: [12, 23, 26],
    features: [
      { title: 'Food recognition', text: 'Computer vision identifies food from a photo.' },
      { title: 'Nutritional analysis', text: 'Macro and micronutrient breakdowns, with insights and deficiency alerts.' },
      { title: 'Voice logging', text: 'Hands-free food logging and navigation throughout the app.' },
      { title: 'Community', text: 'Forums, post sharing and interactions that keep people motivated.' },
      { title: 'Meal planning', text: 'Personal weekly plans with shopping lists and recipe suggestions.' },
      { title: 'Progress analytics', text: 'Charts, trends and goal tracking.' },
    ],
    engineering: [
      'Cross-platform React Native development with Expo SDK',
      'GraphQL federation with StepZen as a unified API layer',
      'Real-time synchronization through Apollo Client subscriptions',
      'Offline-first architecture with multi-level caching',
      'Complete hands-free navigation by voice',
      'Localization for international use',
    ],
    stack: ['React Native', 'TypeScript', 'Expo SDK', 'Apollo Client', 'GraphQL', 'PostgreSQL', 'StepZen', 'Edamam API', 'Expo Camera', 'Reanimated', 'TailwindCSS', 'AsyncStorage', 'Push notifications'],
  },
  {
    id: 'dwella',
    name: 'Dwella',
    tagline: 'Homes, land and trusted home services across Cameroon, in one app.',
    about:
      'Dwella combines property listings, professional services, expert consultations and secure transactions for buyers, sellers, service providers and agents in Cameroon.',
    platform: 'iOS and Android',
    cover: [4, 1, 14],
    features: [
      { title: 'Property marketplace', text: 'Homes, commercial space, land, rentals, hotels and guesthouses, with advanced filters.' },
      { title: 'Home services', text: 'Vetted providers for cleaning, plumbing, electrical work, AC servicing and interior design.' },
      { title: 'Expert consultations', text: 'Legal advisors, mortgage specialists, inspectors and investment consultants.' },
      { title: 'Real-time messaging', text: 'In-app chat between buyers, sellers, agents and providers.' },
      { title: 'Secure transactions', text: 'Multi-currency payments, including the Central African franc (XAF).' },
      { title: 'Role-based management', text: 'User roles with KYC verification and document uploads.' },
    ],
    engineering: [
      'Supabase backend with PostgreSQL and real-time subscriptions',
      'Row Level Security isolating each tenant’s data',
      'Google Sign-In with JWT authentication',
      'Cloud storage for property photos and legal documents',
      'Multi-currency payment gateway integration',
      'Role-based access control for each user type',
    ],
    stack: ['React Native', 'Expo SDK', 'Supabase', 'PostgreSQL', 'Row Level Security', 'Realtime APIs', 'Google authentication', 'JWT', 'Cloud storage', 'WebRTC', 'Push notifications'],
  },
  {
    id: 'zuvia',
    name: 'Zuvia',
    tagline: 'A marketplace where Cameroonians buy, sell and chat in local currency.',
    about:
      'Zuvia adapts the ideas behind global marketplaces to the Central African market, with FCFA pricing, verified sellers and real-time chat.',
    platform: 'iOS and Android',
    cover: [10, 8, 22],
    features: [
      { title: 'Multi-category listings', text: 'Vehicles, electronics, fashion, appliances, health and beauty, sports and arts.' },
      { title: 'Search and filters', text: 'Category filters and instant keyword search.' },
      { title: 'Flexible sign-in', text: 'Google, Facebook, Apple or email.' },
      { title: 'Real-time messaging', text: 'Buyers and sellers talk securely inside the app.' },
      { title: 'Saved listings', text: 'Bookmark products and come back to them later.' },
      { title: 'Verified sellers', text: 'Badges mark trusted vendors for safer transactions.' },
    ],
    engineering: [
      'Supabase backend with PostgreSQL and real-time subscriptions',
      'Row Level Security protecting user data',
      'OAuth sign-in with Google, Facebook and Apple',
      'FCFA currency integration for the local market',
      'Image upload and storage for product listings',
      'Guided onboarding with introductory slides',
    ],
    stack: ['React Native', 'Expo SDK', 'Supabase', 'PostgreSQL', 'Row Level Security', 'Realtime APIs', 'OAuth', 'JWT', 'Cloud storage', 'Push notifications'],
  },
];

export const dashboards: Project[] = [
  {
    id: 'road',
    name: 'Road accident analysis',
    tagline: 'UK accident trends, severity and hotspots, for people who make roads safer.',
    about:
      'An interactive Tableau dashboard covering accident trends, severity and geography across the UK, so policymakers, safety researchers and transport authorities can find patterns quickly.',
    platform: 'Tableau',
    cover: [1],
    features: [
      { title: 'Trends and severity', text: 'Time series, severity breakdowns and mapped accident hotspots.' },
      { title: 'Interactive filters', text: 'Drill down by severity, vehicle type, road and weather conditions.' },
      { title: 'Geospatial view', text: 'Mapbox hotspot mapping for location-based analysis.' },
      { title: 'Contributing factors', text: 'Highlights causes to support targeted safety work.' },
    ],
    engineering: ['Interactive Tableau development', 'ETL and data wrangling with Python and SQL', 'Geospatial analytics with Mapbox', 'Business intelligence storytelling and reporting'],
    stack: ['Tableau', 'Python', 'Pandas', 'NumPy', 'SQL', 'Mapbox'],
  },
  {
    id: 'hr',
    name: 'HR workforce analytics',
    tagline: 'Who is leaving, from where, and how satisfied everyone else is.',
    about:
      'An interactive Tableau dashboard of workforce metrics, attrition and job satisfaction that helps HR teams find what drives people to leave and improve retention.',
    platform: 'Tableau',
    cover: [1],
    features: [
      { title: 'Attrition metrics', text: 'Employee count, a 16.12% attrition rate, and splits by gender and department.' },
      { title: 'Demographics', text: 'Breakdowns by age group, education field and department.' },
      { title: 'Job satisfaction matrix', text: 'Satisfaction ratings by job role.' },
      { title: 'Interactive charts', text: 'Attrition segmented by gender and age bracket.' },
    ],
    engineering: ['Tableau development with advanced filtering', 'ETL and analysis with Python and SQL', 'Attrition calculations and satisfaction scoring', 'Workforce segmentation'],
    stack: ['Tableau', 'Python', 'Pandas', 'NumPy', 'SQL'],
  },
];

export const xai: Project = {
  id: 'xai',
  name: 'Hybrid CNN and vision transformer for food recognition',
  tagline: paper.title,
  about:
    'The model passes local features from ResNet-50 to a Vision Transformer that reads the whole dish in context. Grad-CAM and LIME then show which parts of the photo led to each answer. It runs in a mobile app for diet tracking and nutrition analysis.',
  platform: 'Published research',
  cover: [1],
  features: [
    { title: 'Hybrid architecture', text: 'ResNet-50 for local detail, a Vision Transformer for global context.' },
    { title: 'Explainability', text: 'Grad-CAM and LIME visualize each decision.' },
    { title: 'Mobile integration', text: 'Built into a food-recognition app for diet tracking.' },
    { title: 'Five public datasets', text: 'More accurate than the ViT-only baselines on every one.' },
  ],
  engineering: ['ResNet-50 backbone with a Vision Transformer encoder', 'Evaluated on five public food image datasets', 'ONNX conversion for the mobile app', 'Published in Nutrients, January 2025'],
  stack: ['Python', 'PyTorch', 'ResNet-50', 'Vision Transformer', 'Grad-CAM', 'LIME', 'ONNX'],
  links: [{ label: 'Read the paper', href: paper.url }],
};
