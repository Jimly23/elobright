"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Headphones,
  Mic,
  PenLine,
  ShieldCheck,
} from 'lucide-react';
import Navbar from '@/src/components/Navbar';
import FooterSection from '@/src/components/FooterSection';
import Button from '@/src/components/ui/Button';
import { exam } from '@/src/api/exam';

const IELTS_ID = '11111111-0000-0000-0000-000000000002';
const INTRO_URL = '/english-test/ielts/introduction';

interface ExamData {
  id: string;
  title: string;
  type: string;
  durationMinutes?: number;
}

const ieltsSections = [
  {
    number: '01',
    title: 'Listening',
    description: 'Four recorded sections with varied accents and everyday to academic contexts.',
    icon: Headphones,
  },
  {
    number: '02',
    title: 'Reading',
    description: 'Three passages with varied question types testing comprehension and analysis.',
    icon: BookOpen,
  },
  {
    number: '03',
    title: 'Writing',
    description: 'Task 1 data description or letter, and Task 2 discursive essay.',
    icon: PenLine,
  },
  {
    number: '04',
    title: 'Speaking',
    description: 'Face-to-face style interview covering personal topics and abstract discussion.',
    icon: Mic,
  },
];

const includedItems = [
  'Complete diagnostic across Listening, Reading, Writing, and Speaking',
  'Band score estimation for each section with detailed feedback',
  'Official Elobright certificate upon completing the certification test',
];

const guidelines = [
  'Ensure you have enough uninterrupted time before starting the test.',
  'Use a stable internet connection and working audio/microphone.',
  'Short breaks are available between sections when needed.',
  'You will not lose points for wrong answers.',
];

const Page = () => {
  const router = useRouter();
  const [examData, setExamData] = useState<ExamData | null>(null);

  useEffect(() => {
    const fetchExam = async () => {
      try {
        const tokenStr = document.cookie
          .split('; ')
          .find((row) => row.startsWith('token='));
        const token = tokenStr ? tokenStr.split('=')[1] : undefined;

        const data = await exam.examById(IELTS_ID, token);
        setExamData(data);

        await exam.sectionByExamId(IELTS_ID, token);
      } catch (error) {
        console.error('examById (IELTS) error:', error);
      }
    };

    fetchExam();
  }, []);

  const durationLabel = examData?.durationMinutes
    ? `${examData.durationMinutes} mins`
    : '± 165 mins';

  const handleStartTest = () => {
    const token =
      Cookies.get('token') ||
      (typeof window !== 'undefined' ? localStorage.getItem('token') : null);
    if (!token) {
      router.push(`/signin?callbackUrl=${encodeURIComponent(INTRO_URL)}`);
    } else {
      router.push(INTRO_URL);
    }
  };

  return (
    <>
      <Navbar />

      <main className="bg-white">
        {/* Hero */}
        <section className="border-b border-slate-100 bg-slate-50/70 py-14 md:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-block rounded border border-slate-200 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-600">
                IELTS Academic Test
              </span>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
                {examData?.title || 'IELTS English Test'}
              </h1>

              <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-slate-500">
                Assess your English proficiency for academic and professional
                purposes with the internationally recognised IELTS format.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-slate-400" />
                  {durationLabel}
                </span>
                <span>4 Sections</span>
                <span>Free Certificate</span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button variant="dark" size="lg" onClick={handleStartTest} className="px-7">
                  Start Test
                  <ArrowRight size={16} />
                </Button>
                <a
                  href="#overview"
                  className="inline-flex items-center rounded border border-slate-200 bg-white px-6 py-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Test Overview
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
              <img
                src="/assets/ielts.png"
                alt="IELTS English Language Test"
                className="aspect-video w-full object-cover"
              />
              <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3.5 text-xs font-semibold text-slate-500">
                <span>Format: IELTS Academic</span>
                <span>Listening · Reading · Writing · Speaking</span>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Sections Overview */}
        <section id="overview" className="scroll-mt-20 bg-white py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">
                Test Structure
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                Four sections in one test
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ieltsSections.map((section) => {
                const Icon = section.icon;
                return (
                  <div
                    key={section.number}
                    className="rounded border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded bg-slate-100 text-slate-700">
                        <Icon size={18} />
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        {section.number}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-slate-900">
                      {section.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500">
                      {section.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Included & Guidelines */}
        <section className="border-t border-slate-100 bg-slate-50/70 py-16 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2">
            <div className="rounded border border-slate-200 bg-white p-7">
              <h2 className="text-xl font-bold text-slate-900">
                What you will get
              </h2>
              <ul className="mt-5 space-y-3.5">
                {includedItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm font-medium text-slate-600"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-slate-100 text-slate-800">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded border border-slate-200 bg-white p-7">
              <div>
                <div className="flex items-center gap-2 text-slate-900">
                  <ShieldCheck size={18} className="text-slate-600" />
                  <h2 className="text-xl font-bold">Before you begin</h2>
                </div>
                <ul className="mt-5 space-y-2.5 text-sm font-medium text-slate-500">
                  {guidelines.map((rule) => (
                    <li key={rule} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-slate-100 pt-5">
                <Button variant="dark" size="md" onClick={handleStartTest}>
                  Begin IELTS Test
                  <ArrowRight size={15} />
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
    </>
  );
};

export default Page;
