export interface CourseLesson {
  title: string;
  duration: string;
}

export interface CourseModule {
  title: string;
  lessons: CourseLesson[];
}

export interface Course {
  slug: string;
  title: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  reviews: string;
  students: string;
  lessons: number;
  duration: string;
  price: string;
  image: string;
  summary: string;
  description: string;
  outcomes: string[];
  curriculum: CourseModule[];
  instructor: {
    name: string;
    role: string;
    avatar: string;
  };
  badge?: string;
}

export const COURSES: Course[] = [
  {
    slug: 'advanced-english-toefl-ielts',
    title: 'Advanced English For TOEFL & IELTS Preparation',
    category: 'Test Preparation',
    level: 'Advanced',
    rating: 4.9,
    reviews: '1.560',
    students: '8.400',
    lessons: 48,
    duration: '12 hours',
    price: 'Rp 149.000',
    image: '/course/Ielts&toefl.png',
    badge: 'Best Seller',
    summary:
      'Master the strategies, timing, and academic vocabulary needed to score high on TOEFL and IELTS.',
    description:
      'This course breaks down every section of the TOEFL iBT and IELTS Academic test. You will practise with real question types, learn time-saving strategies, and get feedback on your writing and speaking so you walk into test day knowing exactly what to do.',
    outcomes: [
      'Apply section-by-section strategies for TOEFL iBT and IELTS Academic',
      'Write Task 1 and Task 2 essays with a clear, band-7 structure',
      'Speak fluently with templates for all three IELTS speaking parts',
      'Build the academic vocabulary and note-taking habits examiners expect',
    ],
    curriculum: [
      {
        title: 'Foundations & test format',
        lessons: [
          { title: 'How TOEFL and IELTS are scored', duration: '18 min' },
          { title: 'Diagnostic test and goal setting', duration: '25 min' },
          { title: 'Building a 30-day study plan', duration: '14 min' },
        ],
      },
      {
        title: 'Reading & listening strategies',
        lessons: [
          { title: 'Skimming and scanning under time pressure', duration: '22 min' },
          { title: 'Note-taking for lectures and conversations', duration: '19 min' },
          { title: 'Practice set with answer breakdown', duration: '35 min' },
        ],
      },
      {
        title: 'Writing & speaking that score',
        lessons: [
          { title: 'Task 1: describing charts and processes', duration: '28 min' },
          { title: 'Task 2: argument essays that convince', duration: '31 min' },
          { title: 'Speaking templates and pronunciation drills', duration: '24 min' },
        ],
      },
    ],
    instructor: {
      name: 'Sarah Wijaya',
      role: 'TOEFL & IELTS coach, 9 years',
      avatar:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    slug: 'academic-english-skills',
    title: 'Building Strong English Skills For Academic Use',
    category: 'Academic English',
    level: 'Intermediate',
    rating: 4.7,
    reviews: '980',
    students: '5.200',
    lessons: 36,
    duration: '9 hours',
    price: 'Rp 119.000',
    image: '/course/Grammar.png',
    badge: 'Popular',
    summary:
      'Read papers, join seminars, and write assignments with confidence in an academic setting.',
    description:
      'Designed for university students and researchers, this course covers the reading, writing, and speaking patterns used in higher education. You will learn how to summarise sources, structure arguments, and present ideas clearly in class.',
    outcomes: [
      'Read academic articles faster with a repeatable annotation system',
      'Structure essays and reports with clear topic sentences',
      'Cite sources correctly and paraphrase without losing meaning',
      'Present research confidently in seminars and group discussions',
    ],
    curriculum: [
      {
        title: 'Academic reading',
        lessons: [
          { title: 'Anatomy of a research paper', duration: '16 min' },
          { title: 'Annotation and note-taking systems', duration: '21 min' },
          { title: 'Summarising sources accurately', duration: '18 min' },
        ],
      },
      {
        title: 'Academic writing',
        lessons: [
          { title: 'Paragraphs, cohesion, and flow', duration: '20 min' },
          { title: 'Paraphrasing and citation basics', duration: '24 min' },
          { title: 'Editing checklist for assignments', duration: '15 min' },
        ],
      },
      {
        title: 'Speaking in seminars',
        lessons: [
          { title: 'Signposting your arguments', duration: '17 min' },
          { title: 'Asking and answering questions', duration: '19 min' },
          { title: 'Mini presentation workshop', duration: '26 min' },
        ],
      },
    ],
    instructor: {
      name: 'Daniel Hartono',
      role: 'Academic writing lecturer',
      avatar:
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    slug: 'english-foundations',
    title: 'English Foundations For Daily Communication',
    category: 'General English',
    level: 'Beginner',
    rating: 4.8,
    reviews: '1.240',
    students: '12.800',
    lessons: 42,
    duration: '10 hours',
    price: 'Free',
    image: '/course/Speaking.png',
    badge: 'Start here',
    summary:
      'Build the everyday English you need for conversations, travel, and daily life.',
    description:
      'A friendly starting point for anyone who wants to speak English without overthinking. Short lessons cover the phrases, grammar, and pronunciation you actually use in daily conversations, with plenty of speaking practice.',
    outcomes: [
      'Introduce yourself and hold a simple everyday conversation',
      'Use present, past, and future tenses without freezing up',
      'Handle travel, shopping, and phone situations confidently',
      'Pronounce common words clearly with guided drills',
    ],
    curriculum: [
      {
        title: 'First conversations',
        lessons: [
          { title: 'Greetings and introductions', duration: '12 min' },
          { title: 'Small talk that keeps going', duration: '15 min' },
          { title: 'Asking for help politely', duration: '13 min' },
        ],
      },
      {
        title: 'Everyday grammar',
        lessons: [
          { title: 'Present simple in real situations', duration: '18 min' },
          { title: 'Past tense stories', duration: '17 min' },
          { title: 'Plans with going to and will', duration: '16 min' },
        ],
      },
      {
        title: 'Real-life practice',
        lessons: [
          { title: 'At the airport and hotel', duration: '20 min' },
          { title: 'Shopping and ordering food', duration: '18 min' },
          { title: 'Phone calls and messages', duration: '14 min' },
        ],
      },
    ],
    instructor: {
      name: 'Nadia Putri',
      role: 'General English teacher',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    slug: 'workplace-english',
    title: 'Practical English For Workplace Communication',
    category: 'Business English',
    level: 'Intermediate',
    rating: 4.8,
    reviews: '1.100',
    students: '6.700',
    lessons: 30,
    duration: '8 hours',
    price: 'Rp 129.000',
    image: '/course/BusinessEnglish.png',
    summary:
      'Write clearer emails, run better meetings, and speak up confidently at work.',
    description:
      'Practical workplace English for professionals who use English every day. Learn the phrases and structures that make emails, meetings, and presentations sound clear, polite, and confident.',
    outcomes: [
      'Write emails that get read and answered quickly',
      'Lead and contribute to meetings in English',
      'Present updates with a clear structure and confident delivery',
      'Handle negotiations and feedback politely',
    ],
    curriculum: [
      {
        title: 'Professional email',
        lessons: [
          { title: 'Subject lines and openings', duration: '14 min' },
          { title: 'Requests, follow-ups, and reminders', duration: '18 min' },
          { title: 'Tone: direct without being rude', duration: '16 min' },
        ],
      },
      {
        title: 'Meetings',
        lessons: [
          { title: 'Opening, agreeing, and disagreeing', duration: '20 min' },
          { title: 'Interrupting and clarifying politely', duration: '17 min' },
          { title: 'Summarising decisions and next steps', duration: '15 min' },
        ],
      },
      {
        title: 'Presentations & negotiation',
        lessons: [
          { title: 'Structuring a short update', duration: '22 min' },
          { title: 'Handling questions with confidence', duration: '19 min' },
          { title: 'Negotiation phrases that work', duration: '21 min' },
        ],
      },
    ],
    instructor: {
      name: 'Michael Tan',
      role: 'Business communication trainer',
      avatar:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    },
  },
  {
    slug: 'vocabulary-builder',
    title: 'Build A Vocabulary That Sticks',
    category: 'Vocabulary',
    level: 'Beginner',
    rating: 4.8,
    reviews: '860',
    students: '4.900',
    lessons: 28,
    duration: '7 hours',
    price: 'Rp 89.000',
    image: '/course/Vocabulary.png',
    badge: 'New',
    summary:
      'Learn words in context, remember them longer, and use them naturally.',
    description:
      'A practical vocabulary course for learners who want to stop forgetting words. Each lesson introduces words in real sentences, gives you a simple review system, and ends with speaking practice so new vocabulary becomes part of how you actually talk.',
    outcomes: [
      'Learn 500+ useful words in real-life context',
      'Use spaced review to remember words longer',
      'Choose the right word for the right situation',
      'Say new words clearly with guided pronunciation drills',
    ],
    curriculum: [
      {
        title: 'Words for everyday life',
        lessons: [
          { title: 'People and relationships', duration: '16 min' },
          { title: 'Food, travel, and shopping', duration: '18 min' },
          { title: 'Feelings and opinions', duration: '15 min' },
        ],
      },
      {
        title: 'Remember what you learn',
        lessons: [
          { title: 'Building a review habit', duration: '14 min' },
          { title: 'Word families and collocations', duration: '20 min' },
          { title: 'Common mistakes to avoid', duration: '17 min' },
        ],
      },
      {
        title: 'Use it in real life',
        lessons: [
          { title: 'Describing people and places', duration: '19 min' },
          { title: 'Telling stories with new words', duration: '22 min' },
          { title: 'Mini speaking challenge', duration: '18 min' },
        ],
      },
    ],
    instructor: {
      name: 'Nadia Putri',
      role: 'Vocabulary & speaking coach',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    },
  },
];

export const getCourseBySlug = (slug: string) =>
  COURSES.find((course) => course.slug === slug);

export const getRelatedCourses = (slug: string, limit = 3) =>
  COURSES.filter((course) => course.slug !== slug).slice(0, limit);
