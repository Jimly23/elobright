export type ProductCategory = 'ebook' | 'game';

export interface Product {
  id: string;
  category: ProductCategory;
  title: string;
  tagline: string;
  description: string;
  coverLabel: string;
  price: string;
  badge?: string;
  level: string;
  rating: number;
  learners: string;
  /** Tailwind gradient classes used for the product artwork */
  accent: string;
  features: string[];
  href: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'toefl-master-guide',
    category: 'ebook',
    title: 'TOEFL iBT Master Guide',
    tagline: 'Strategies for all four skills',
    description:
      'A complete playbook for Reading, Listening, Speaking, and Writing with practice sets and answer breakdowns.',
    coverLabel: 'TOEFL',
    price: 'Rp 99.000',
    badge: 'Best Seller',
    level: 'Advanced',
    rating: 4.9,
    learners: '8.2k',
    accent: 'from-blue-500 via-blue-600 to-indigo-700',
    features: ['320 pages PDF', '4 full practice tests', 'Answer explanations'],
    href: '/signup',
  },
  {
    id: 'ielts-band-7-playbook',
    category: 'ebook',
    title: 'IELTS Band 7+ Playbook',
    tagline: 'Templates for Writing & Speaking',
    description:
      'Band-9 sentence frames, model answers, and examiner notes so you always know what to write next.',
    coverLabel: 'IELTS',
    price: 'Rp 89.000',
    badge: 'New',
    level: 'Intermediate',
    rating: 4.8,
    learners: '6.4k',
    accent: 'from-violet-500 via-purple-600 to-fuchsia-600',
    features: ['180 pages PDF', '50 model answers', 'Band descriptor checklist'],
    href: '/signup',
  },
  {
    id: 'grammar-vocab-bundle',
    category: 'ebook',
    title: 'Grammar & Vocabulary Bundle',
    tagline: 'Everyday English, made simple',
    description:
      '120 grammar rules and 1,000 high-frequency words with spaced-repetition flashcards you can print.',
    coverLabel: 'GRAMMAR',
    price: 'Free',
    level: 'Beginner',
    rating: 4.7,
    learners: '12.5k',
    accent: 'from-emerald-500 via-teal-500 to-cyan-600',
    features: ['150 pages PDF', '1,000 word list', 'Printable flashcards'],
    href: '/signup',
  },
  {
    id: 'word-battle-arena',
    category: 'game',
    title: 'Word Battle Arena',
    tagline: 'Real-time vocabulary duel',
    description:
      'Challenge friends or players worldwide to translate and spell words faster than your opponent.',
    coverLabel: 'WORD BATTLE',
    price: 'Free',
    badge: 'Most Played',
    level: 'All Levels',
    rating: 4.9,
    learners: '15.1k',
    accent: 'from-rose-500 via-pink-600 to-red-600',
    features: ['1v1 multiplayer', 'Daily word challenges', 'Global leaderboard'],
    href: '/signup',
  },
  {
    id: 'grammar-quest',
    category: 'game',
    title: 'Grammar Quest',
    tagline: 'Fix sentences, level up',
    description:
      'Travel through themed levels by spotting grammar mistakes, unlocking badges and streak bonuses.',
    coverLabel: 'GRAMMAR QUEST',
    price: 'Free',
    badge: 'Popular',
    level: 'Beginner',
    rating: 4.8,
    learners: '11.3k',
    accent: 'from-amber-500 via-orange-500 to-rose-500',
    features: ['60 story levels', 'Streak rewards', 'Hint system'],
    href: '/signup',
  },
  {
    id: 'listening-challenge',
    category: 'game',
    title: 'Listening Challenge',
    tagline: 'Guess the phrase you hear',
    description:
      'Train your ear with fast-paced audio rounds: accents, numbers, and real-life conversations.',
    coverLabel: 'LISTENING',
    price: 'Free',
    badge: 'New',
    level: 'Intermediate',
    rating: 4.6,
    learners: '3.2k',
    accent: 'from-sky-500 via-cyan-500 to-blue-600',
    features: ['5 accent modes', 'Timed audio rounds', 'Progress tracking'],
    href: '/signup',
  },
];

export const PRODUCT_STATS = [
  { value: '6+', label: 'Digital products' },
  { value: '25k+', label: 'Active learners' },
  { value: '4.8', label: 'Average rating' },
  { value: '100%', label: 'Free to start' },
];
