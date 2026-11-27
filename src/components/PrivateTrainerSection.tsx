import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CalendarCheck,
  GraduationCap,
  Languages,
  Sparkles,
  Star,
} from 'lucide-react';
import { TRAINERS } from '@/src/constants/trainers';

export default function PrivateTrainerSection() {
  return (
    <section className="relative overflow-hidden bg-[#f8fbff] py-20">
      {/* Decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-200/30 blur-[110px]" />
        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-indigo-200/30 blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#dbeafe_1px,transparent_1px)] [background-size:26px_26px] opacity-40" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-blue-100 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500 shadow-sm">
              Private trainer
            </span>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Learn faster with a private trainer
            </h2>
            <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-500">
              One-on-one sessions built around your goal, your level, and your
              schedule. Pick a trainer and start with a free placement call.
            </p>
          </div>

          <Link
            href="/english-club"
            className="inline-flex w-fit items-center gap-1.5 rounded border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition-colors hover:border-blue-200 hover:text-blue-600"
          >
            See all trainers
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Trainer cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINERS.map((trainer) => (
            <article
              key={trainer.id}
              className="group flex h-full flex-col overflow-hidden rounded border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50"
            >
              {/* Photo */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/65 via-slate-900/5 to-transparent" />

                <span
                  className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[9px] font-black uppercase tracking-wide backdrop-blur ${
                    trainer.available
                      ? 'bg-emerald-50/95 text-emerald-600'
                      : 'bg-slate-900/80 text-white'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      trainer.available ? 'bg-emerald-500' : 'bg-amber-400'
                    }`}
                  />
                  {trainer.available ? 'Available' : 'Fully booked'}
                </span>

                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-black text-slate-700 backdrop-blur">
                  <Star size={11} className="fill-amber-400 text-amber-400" />
                  {trainer.rating}
                </span>

                <p className="absolute bottom-3 left-4 text-[10px] font-black uppercase tracking-[0.14em] text-white/85">
                  {trainer.specialty}
                </p>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-600">
                  {trainer.name}
                </h3>
                <p className="mt-1 text-xs font-bold text-blue-600">
                  {trainer.role}
                </p>

                <div className="mt-4 space-y-2 text-[11px] font-semibold text-slate-500">
                  <p className="flex items-start gap-2">
                    <GraduationCap
                      size={14}
                      className="mt-px shrink-0 text-blue-500"
                    />
                    {trainer.education}
                  </p>
                  <p className="flex items-center gap-2">
                    <Briefcase size={14} className="shrink-0 text-blue-500" />
                    {trainer.experience} experience
                  </p>
                  <p className="flex items-center gap-2">
                    <Languages size={14} className="shrink-0 text-blue-500" />
                    {trainer.languages}
                  </p>
                </div>

                <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
                  {trainer.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-slate-100 bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-600"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-wide text-slate-400">
                      Sessions
                    </p>
                    <p className="text-sm font-black text-slate-900">
                      {trainer.sessions}
                    </p>
                  </div>
                  <Link
                    href="/english-club"
                    className="inline-flex items-center gap-1 rounded bg-slate-900 px-3.5 py-2 text-[11px] font-bold text-white transition-colors hover:bg-blue-600"
                  >
                    Book
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Helper strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded border border-blue-100 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-600">
              <CalendarCheck size={18} />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900">
                Not sure which trainer fits?
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500">
                Take a free 10-minute placement call and we will match you with
                the right coach.
              </p>
            </div>
          </div>

          <Link
            href="/english-club"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded bg-blue-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-blue-100 transition-colors hover:bg-blue-600 sm:w-auto"
          >
            <Sparkles size={15} />
            Get matched
          </Link>
        </div>
      </div>
    </section>
  );
}
