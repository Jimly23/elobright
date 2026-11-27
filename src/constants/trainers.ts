export interface Trainer {
  id: number;
  name: string;
  role: string;
  specialty: string;
  education: string;
  experience: string;
  sessions: string;
  rating: number;
  expertise: string[];
  languages: string;
  image: string;
  available: boolean;
}

export const TRAINERS: Trainer[] = [
  {
    id: 1,
    name: 'Nadia Putri',
    role: 'IELTS & Speaking Coach',
    specialty: 'Speaking confidence',
    education: 'Universitas Indonesia',
    experience: '7 years',
    sessions: '1.200+',
    rating: 4.9,
    expertise: ['IELTS Speaking', 'Pronunciation', 'Fluency'],
    languages: 'English · Indonesian',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
    available: true,
  },
  {
    id: 2,
    name: 'Daniel Hartono',
    role: 'Academic Writing Coach',
    specialty: 'Writing that scores',
    education: 'Universitas Gadjah Mada',
    experience: '9 years',
    sessions: '1.800+',
    rating: 4.8,
    expertise: ['TOEFL Writing', 'Essays', 'Grammar'],
    languages: 'English · Indonesian',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop',
    available: true,
  },
  {
    id: 3,
    name: 'Sarah Wijaya',
    role: 'TOEFL & IELTS Coach',
    specialty: 'Test strategy',
    education: 'Monash University',
    experience: '9 years',
    sessions: '2.100+',
    rating: 4.9,
    expertise: ['TOEFL iBT', 'IELTS Reading', 'Test Strategy'],
    languages: 'English · Indonesian',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop',
    available: false,
  },
  {
    id: 4,
    name: 'Michael Tan',
    role: 'Business English Trainer',
    specialty: 'Career communication',
    education: 'Nanyang Technological University',
    experience: '8 years',
    sessions: '950+',
    rating: 4.8,
    expertise: ['Business English', 'Interview Prep', 'Public Speaking'],
    languages: 'English · Indonesian',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop',
    available: true,
  },
];
