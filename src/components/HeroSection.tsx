import Link from 'next/link'
import React from 'react'
import {
  ArrowRight,
  FileText,
  GraduationCap,
  Headphones,
  Mic,
} from 'lucide-react'
import Button from '@/src/components/ui/Button'

const avatars = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=80&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=80&auto=format&fit=crop',
]

const skillChips = [
  { icon: FileText, color: 'text-blue-600', rotate: '-rotate-6' },
  { icon: GraduationCap, color: 'text-indigo-600', rotate: 'rotate-3' },
  { icon: Mic, color: 'text-sky-500', rotate: '-rotate-3' },
  { icon: Headphones, color: 'text-emerald-500', rotate: 'rotate-6' },
]

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-white pb-28 pt-24">
      {/* Soft glow behind the headline */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-blue-50 blur-[120px]" />
      </div>

      {/* Halftone dot decorations on both sides */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-[16%] min-w-[110px] opacity-70"
        style={{
          backgroundImage: 'radial-gradient(#bfdbfe 1.6px, transparent 1.6px)',
          backgroundSize: '14px 14px',
          maskImage: 'linear-gradient(to right, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, black, transparent)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-[16%] min-w-[110px] opacity-70"
        style={{
          backgroundImage: 'radial-gradient(#bfdbfe 1.6px, transparent 1.6px)',
          backgroundSize: '14px 14px',
          maskImage: 'linear-gradient(to left, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to left, black, transparent)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        {/* Social proof badge */}
        <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white/90 py-1.5 pl-2 pr-5 shadow-sm backdrop-blur">
          <div className="flex -space-x-2">
            {avatars.map((src, index) => (
              <img
                key={index}
                src={src}
                alt=""
                loading="lazy"
                className="h-7 w-7 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>
          <span className="text-sm text-slate-500">
            <span className="font-extrabold text-slate-900">10,000+</span> learners
            certified
          </span>
        </div>

        {/* Headline with inline skill chips */}
        <h1 className="mx-auto mt-9 max-w-4xl text-4xl font-extrabold leading-[1.06] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
          A new{' '}
          <span className="mx-1 inline-flex translate-y-1 items-center -space-x-2 align-middle">
            {skillChips.map(({ icon: Icon, color, rotate }, index) => (
              <span
                key={index}
                className={`flex h-11 w-11 items-center justify-center rounded border border-slate-200 bg-white shadow-[0_10px_24px_-10px_rgba(15,23,42,0.45)] sm:h-14 sm:w-14 lg:h-16 lg:w-16 lg:rounded ${rotate}`}
              >
                <Icon
                  className={`h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 ${color}`}
                  strokeWidth={2.2}
                />
              </span>
            ))}
          </span>{' '}
          English test every day. You never stop improving.
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-base font-medium leading-relaxed text-slate-500 md:text-lg">
          Take a test once. Elobright scores your reading, listening, writing, and
          speaking, builds a personalized certificate, and tracks your progress on
          every device — on your schedule.
        </p>

        <div className="mt-10 flex flex-col items-center">
          <Link href="/signup">
            <Button size="lg" className="group hover:-translate-y-1">
              Start your first test
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Button>
          </Link>
          <p className="mt-4 text-xs font-medium text-slate-400">
            No credit card needed. Setup takes about a minute.
          </p>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
