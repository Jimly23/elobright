"use client";

import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  category: string;
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    category: 'Platform',
    question: 'What is Elobright and how does it work?',
    answer:
      'Elobright is an online English learning and certification platform. You can take TOEFL and IELTS practice tests, join weekly speaking sessions in Elo Club, learn from structured courses, and subscribe to private trainer sessions for guided test preparation.',
  },
  {
    category: 'Tests & Scores',
    question: 'How are the TOEFL and IELTS practice tests scored?',
    answer:
      'Your Reading and Listening answers are scored automatically right after you finish each section, while Writing and Speaking tasks follow official TOEFL iBT and IELTS rubric criteria so you get a clear breakdown of your strengths and areas to improve.',
  },
  {
    category: 'Certification',
    question: 'Do I receive a certificate after completing an English test?',
    answer:
      'Yes. Once you complete a certification exam and your scores are finalized, you can view your score breakdown in your dashboard and download your official Elobright certificate directly.',
  },
  {
    category: 'Private Trainer',
    question: 'How do Private Trainer sessions and subscriptions work?',
    answer:
      'Each private trainer offers a structured multi-session curriculum (Sesi 1 through Sesi 6) tailored to a specific skill such as TOEFL Speaking, TOEFL Reading, IELTS Speaking, or IELTS Writing. You simply subscribe on the trainer detail page to unlock all session materials and practice prompts.',
  },
  {
    category: 'Elo Club',
    question: 'Is Elo Club suitable for beginners who feel nervous speaking?',
    answer:
      'Absolutely. Elo Club is designed to be beginner-friendly and pressure-free. Rooms are capped at 6 learners so everyone gets a chance to speak, and coaches share gentle, practical notes after every session.',
  },
  {
    category: 'Account & Access',
    question: 'Can I pause or resume an exam if my connection drops?',
    answer:
      'Yes. Your section answers are cached automatically while you work. If you accidentally close your browser or lose connection, you can continue right from the Resume Exam banner on the home page.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="relative overflow-hidden bg-[#f8fbff] py-20 md:py-24">
      {/* Subtle background decoration matching project sections */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-200/30 blur-[110px]" />
        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-indigo-200/30 blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#dbeafe_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500 shadow-sm">
            <HelpCircle size={13} />
            Frequently Asked Questions
          </span>
        </div>

        {/* Single-column Interactive Accordion List */}
        <div className="space-y-3">
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded border transition-all duration-300 ${
                  isOpen
                    ? 'border-blue-200 bg-white shadow-lg shadow-blue-100/50'
                    : 'border-slate-100 bg-white shadow-sm hover:border-blue-100'
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(index)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors"
                >
                  <div className="space-y-1.5">
                    <span className="inline-block rounded bg-blue-50 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-blue-600">
                      {faq.category}
                    </span>
                    <h3
                      className={`text-base font-bold leading-snug tracking-tight transition-colors md:text-[17px] ${
                        isOpen ? 'text-blue-600' : 'text-slate-900'
                      }`}
                    >
                      {faq.question}
                    </h3>
                  </div>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                      isOpen
                        ? 'rotate-180 bg-blue-500 text-white shadow-sm shadow-blue-200'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    <ChevronDown size={16} strokeWidth={2.5} />
                  </span>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-slate-100 px-6 pb-5 pt-4">
                      <p className="text-sm font-medium leading-relaxed text-slate-600">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
