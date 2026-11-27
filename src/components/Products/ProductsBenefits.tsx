import Link from 'next/link';
import {
  ArrowRight,
  Download,
  Gamepad2,
  Sparkles,
  TrendingUp,
  ShieldCheck,
} from 'lucide-react';

const BENEFITS = [
  {
    icon: Download,
    title: 'Instant access',
    description: 'Download ebooks as PDF right after checkout — no waiting, no shipping.',
  },
  {
    icon: Gamepad2,
    title: 'Learn by playing',
    description: 'Short game rounds turn vocabulary and grammar drills into a daily habit.',
  },
  {
    icon: TrendingUp,
    title: 'Track your progress',
    description: 'Streaks, levels, and score history show exactly how far you have come.',
  },
  {
    icon: ShieldCheck,
    title: 'Free to start',
    description: 'Every account gets free ebooks and games. Upgrade only when you need more.',
  },
];

export default function ProductsBenefits() {
  return (
    <>
      <section className="bg-[#f8fbff] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-blue-100 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500">
              Why Elobright Products
            </span>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Built to keep you learning
            </h2>
            <p className="mt-4 text-base font-medium text-slate-500">
              Every product is made by English teachers and designed to fit into a
              busy schedule.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="group rounded border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded bg-blue-50 text-blue-500 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{benefit.title}</h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white pb-24 pt-4">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 px-8 py-16 text-center shadow-2xl shadow-blue-200 md:px-16">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
              <div className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-white/10" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.25)_1px,transparent_0)] [background-size:22px_22px] opacity-40" />
            </div>

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">
                <Sparkles size={13} fill="currentColor" />
                Start free today
              </span>
              <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                Your next English habit starts here
              </h2>
              <p className="mt-4 text-base font-medium text-blue-100">
                Grab a free ebook, play a quick game, and watch your progress grow.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/signup"
                  className="inline-flex w-full items-center justify-center gap-2 rounded bg-white px-10 py-4 text-base font-semibold text-slate-900 shadow-lg transition-all hover:bg-blue-50 active:scale-95 sm:w-auto"
                >
                  Get Access <ArrowRight size={18} />
                </Link>
                <Link
                  href="/sertification/english-test"
                  className="inline-flex w-full items-center justify-center gap-2 rounded border border-white/40 bg-white/10 px-10 py-4 text-base font-semibold text-white backdrop-blur transition-all hover:bg-white/20 active:scale-95 sm:w-auto"
                >
                  Try English Test
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
