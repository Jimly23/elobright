import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Gamepad2,
  Play,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import Button from '@/src/components/ui/Button';
import { PRODUCT_STATS } from '@/src/constants/products';

export default function ProductsHero() {
  return (
    <section className="relative overflow-hidden bg-[#f8fbff] pt-14 pb-20">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-32 h-[420px] w-[420px] rounded-full bg-blue-200/50 blur-[120px]" />
        <div className="absolute -right-20 top-16 h-[360px] w-[360px] rounded-full bg-indigo-200/40 blur-[110px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#bfdbfe_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Copy */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
              <Sparkles size={14} className="text-blue-500" fill="currentColor" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-600">
                Elobright Products
              </span>
            </div>

            <h1 className="mt-7 text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 md:text-6xl xl:text-7xl">
              Learn English with{' '}
              <span className="relative inline-block">
                <span className="absolute inset-x-[-8px] inset-y-1 -rotate-1 rounded bg-blue-100" />
                <span className="relative px-1">books &amp; games</span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-slate-500 md:text-lg">
              Download practical ebooks and play bite-sized games built by English
              teachers. Study at your own pace, then turn practice into a habit.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="#catalog">
                <Button size="lg" className="w-full hover:-translate-y-1 sm:w-auto">
                  Explore Catalog <ArrowRight size={18} />
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Get Access <Sparkles size={18} />
                </Button>
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-700">4.8 average rating</span>
              </div>
              <div className="hidden h-5 w-px bg-slate-200 sm:block" />
              <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <Users size={16} className="text-blue-500" />
                25,000+ learners
              </div>
            </div>
          </div>

          {/* Product collage */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="relative h-[430px] sm:h-[470px]">
              {/* Ebook mockup */}
              <div className="absolute left-0 top-10 w-[55%] max-w-[240px] -rotate-6 overflow-hidden rounded bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 p-5 text-white shadow-[0_30px_60px_-18px_rgba(37,99,235,0.65)] ring-1 ring-white/20 transition-transform duration-300 hover:-translate-y-2 hover:rotate-[-3deg]">
                <div className="absolute inset-y-0 left-0 w-2 bg-white/15" />
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-100">
                    Elobright
                  </span>
                  <BookOpen size={16} className="text-blue-200" />
                </div>
                <p className="mt-10 text-3xl font-black leading-none tracking-tight">TOEFL</p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-100">
                  Master Guide
                </p>
                <div className="mt-6 space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-white/25" />
                  <div className="h-1.5 w-4/5 rounded-full bg-white/20" />
                  <div className="h-1.5 w-2/3 rounded-full bg-white/15" />
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide">
                    2026 Edition
                  </span>
                  <span className="text-[10px] font-bold text-blue-100">PDF</span>
                </div>
              </div>

              {/* Game mockup */}
              <div className="absolute bottom-0 right-0 w-[64%] max-w-[290px] rotate-3 rounded bg-white p-5 shadow-[0_30px_70px_-20px_rgba(15,23,42,0.35)] ring-1 ring-slate-100 transition-transform duration-300 hover:-translate-y-2 hover:rotate-1">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-lg shadow-rose-200">
                    <Gamepad2 size={22} />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] font-black uppercase tracking-wide text-emerald-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Live
                  </span>
                </div>
                <p className="mt-4 text-lg font-black leading-tight text-slate-900">
                  Word Battle Arena
                </p>
                <p className="text-xs font-semibold text-slate-400">
                  Real-time vocabulary duel
                </p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <span className="h-6 w-6 rounded-full border-2 border-white bg-blue-400" />
                    <span className="h-6 w-6 rounded-full border-2 border-white bg-violet-400" />
                    <span className="h-6 w-6 rounded-full border-2 border-white bg-rose-400" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-500">
                    2,480 playing now
                  </span>
                </div>
                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-rose-500 to-orange-400" />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-400">Level 12</span>
                  <span className="inline-flex items-center gap-1.5 rounded bg-slate-900 px-3 py-1.5 text-[11px] font-bold text-white">
                    <Play size={10} fill="currentColor" /> Play
                  </span>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-1 right-2 flex items-center gap-1.5 rounded bg-white px-3 py-2 shadow-xl ring-1 ring-slate-100">
                <Star size={14} className="fill-amber-400 text-amber-400" />
                <span className="text-xs font-black text-slate-800">4.9</span>
              </div>
              <div className="absolute bottom-8 left-0 flex items-center gap-2 rounded bg-white px-3 py-2 shadow-xl ring-1 ring-slate-100">
                <Users size={14} className="text-blue-500" />
                <span className="text-xs font-black text-slate-800">25k+ learners</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded border border-blue-100/70 bg-blue-100/60 shadow-sm md:grid-cols-4">
          {PRODUCT_STATS.map((stat) => (
            <div key={stat.label} className="bg-white px-6 py-7 text-center">
              <p className="text-3xl font-black tracking-tight text-slate-900">{stat.value}</p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
