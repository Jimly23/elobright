import Link from 'next/link';
import { ArrowRight, Check, Clock } from 'lucide-react';
import Button from '@/src/components/ui/Button';

const testCards = [
  {
    title: 'TOEFL Test',
    type: 'TOEFL',
    tag: 'iBT format',
    description:
      'Our most complete English test — reading, writing, listening, and speaking.',
    sections: '4 sections',
    duration: '± 2 hours',
    points: [
      'Reading, listening & writing',
      'Instant section scores',
      'Official-style certificate',
    ],
    href: '/english-test/toefl',
    image: '/assets/toefl.png',
  },
  {
    title: 'IELTS Test',
    type: 'IELTS',
    tag: 'Academic',
    description:
      'Certify your English with reading, writing, listening, and speaking practice.',
    sections: '4 sections',
    duration: '± 2 hours 45 min',
    points: [
      'Academic & general practice',
      'Band score breakdown',
      'Personal feedback report',
    ],
    href: '/english-test/ielts',
    image: '/assets/ielts.png',
  },
];

export default function FeaturedSection() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded border border-blue-100 bg-blue-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500">
            Featured English Test
          </span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Test your English now
          </h2>
          <p className="mt-4 text-base font-medium leading-relaxed text-slate-500">
            Two internationally recognised tests, one simple experience.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testCards.map((test) => (
            <article
              key={test.type}
              className="group flex h-full flex-col overflow-hidden rounded border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/60"
            >
              {/* Test banner image */}
              <div className="relative aspect-video w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                <img
                  src={test.image}
                  alt={test.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute right-4 top-4 rounded border border-slate-200 bg-white/95 px-2.5 py-1 text-[10px] font-bold text-slate-600 shadow-sm backdrop-blur-sm">
                  {test.tag}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-blue-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-blue-600">
                    {test.type}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                    {test.sections}
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
                  {test.title}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500">
                  {test.description}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {test.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs font-semibold text-slate-600"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <Clock size={14} className="text-slate-400" />
                    {test.duration}
                  </div>

                  <Link href={test.href}>
                    <Button
                      variant="dark"
                      className="px-5 py-2.5 text-xs"
                    >
                      Get Started
                      <ArrowRight
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </Button>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
