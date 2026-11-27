"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lock,
  Play,
  Sparkles,
  Star,
  Unlock,
  X,
} from 'lucide-react';
import Button from '@/src/components/ui/Button';
import { Trainer, TrainerSession } from '@/src/constants/trainers';

interface TrainerDetailClientProps {
  trainer: Trainer;
  otherTrainers: Trainer[];
}

type PlanId = 'monthly' | 'quarterly';

export default function TrainerDetailClient({
  trainer,
  otherTrainers,
}: TrainerDetailClientProps) {
  const storageKey = `elobright-trainer-sub:${trainer.slug}`;
  const completedKey = `elobright-trainer-done:${trainer.slug}`;

  const [isSubscribed, setIsSubscribed] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('monthly');
  const [isSubscribeOpen, setIsSubscribeOpen] = useState(false);
  const [pendingSession, setPendingSession] = useState<TrainerSession | null>(
    null,
  );
  const [activeSession, setActiveSession] = useState<TrainerSession | null>(
    null,
  );
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      if (localStorage.getItem(storageKey) === 'active') {
        setIsSubscribed(true);
      }
      const savedDone = localStorage.getItem(completedKey);
      if (savedDone) {
        const parsed = JSON.parse(savedDone);
        if (Array.isArray(parsed)) setCompletedIds(parsed);
      }
    } catch {
      // Ignore storage read errors
    }
  }, [storageKey, completedKey]);

  const handleOpenSubscribe = (session?: TrainerSession) => {
    setPendingSession(session ?? null);
    setIsSubscribeOpen(true);
  };

  const handleConfirmSubscribe = () => {
    setIsSubscribed(true);
    try {
      localStorage.setItem(storageKey, 'active');
    } catch {
      // Ignore storage write errors
    }
    setIsSubscribeOpen(false);
    if (pendingSession) {
      setActiveSession(pendingSession);
      setPendingSession(null);
    }
  };

  const handleResetSubscription = () => {
    setIsSubscribed(false);
    setActiveSession(null);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleSessionCompleted = (sessionId: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(sessionId)
        ? prev.filter((id) => id !== sessionId)
        : [...prev, sessionId];
      try {
        localStorage.setItem(completedKey, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  };

  const activeSessionIndex = activeSession
    ? trainer.sessionsList.findIndex((s) => s.id === activeSession.id)
    : -1;
  const nextSession =
    activeSessionIndex >= 0 &&
    activeSessionIndex < trainer.sessionsList.length - 1
      ? trainer.sessionsList[activeSessionIndex + 1]
      : null;

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#f8fbff] pb-16 pt-10">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-[360px] w-[360px] rounded-full bg-blue-200/40 blur-[110px]" />
          <div className="absolute -right-16 top-20 h-[320px] w-[320px] rounded-full bg-indigo-200/30 blur-[100px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#dbeafe_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-400">
            <Link href="/" className="transition-colors hover:text-blue-600">
              Home
            </Link>
            <ChevronRight size={13} />
            <Link
              href="/#private-trainers"
              className="transition-colors hover:text-blue-600"
            >
              Private Trainers
            </Link>
            <ChevronRight size={13} />
            <span className="truncate text-slate-600">{trainer.name}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
            {/* Hero Copy */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-blue-600">
                    Private Trainer
                  </span>
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-black uppercase tracking-wide text-slate-600">
                    {trainer.role}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wide ${
                      trainer.available
                        ? 'bg-emerald-50 text-emerald-600'
                        : 'bg-slate-900 text-white'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        trainer.available ? 'bg-emerald-500' : 'bg-amber-400'
                      }`}
                    />
                    {trainer.available ? 'Available' : 'Fully booked'}
                  </span>
                </div>

                <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">
                  {trainer.name}
                  <span className="mt-1 block text-2xl font-bold text-blue-600 md:text-3xl">
                    {trainer.role}
                  </span>
                </h1>

                <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-500">
                  {trainer.bio}
                </p>

                {/* Stats row */}
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-2">
                    <span className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, index) => (
                        <Star
                          key={index}
                          size={14}
                          className={
                            index < Math.round(trainer.rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'fill-slate-200 text-slate-200'
                          }
                        />
                      ))}
                    </span>
                    <span className="font-bold text-slate-800">
                      {trainer.rating}
                    </span>
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen size={15} className="text-blue-500" />
                    {trainer.sessionsList.length} Sesi Materi
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 size={15} className="text-blue-500" />
                    {trainer.sessions} sessions taught
                  </span>
                </div>

                {/* Program Highlights */}
                <ul className="mt-5 space-y-2 text-sm font-semibold text-slate-600">
                  {trainer.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-600">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hero Subscription CTA */}
              <div className="mt-7">
                <div className="flex flex-wrap items-center gap-3">
                  {!isSubscribed ? (
                    <>
                      <Button
                        size="lg"
                        onClick={() => handleOpenSubscribe()}
                        className="px-7"
                      >
                        <Sparkles size={18} />
                        Berlangganan untuk Akses Materi
                      </Button>
                      <a href="#materi">
                        <Button variant="secondary" size="lg" className="px-7">
                          Lihat Daftar Sesi
                          <ArrowRight size={16} />
                        </Button>
                      </a>
                    </>
                  ) : (
                    <>
                      <a href="#materi">
                        <Button size="lg" className="px-7">
                          <Unlock size={18} />
                          Akses Semua Materi ({trainer.sessionsList.length} Sesi)
                        </Button>
                      </a>
                      <span className="inline-flex items-center gap-2 rounded border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700">
                        <CheckCircle2 size={15} />
                        Langganan Aktif
                      </span>
                    </>
                  )}
                </div>

                {!isSubscribed ? (
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-slate-400">
                    <Lock size={12} className="text-slate-400" />
                    Berlangganan terlebih dahulu untuk membuka seluruh materi Sesi 1
                    hingga Sesi {trainer.sessionsList.length}.
                  </p>
                ) : (
                  <p className="mt-3 text-xs font-medium text-slate-500">
                    {completedIds.length} dari {trainer.sessionsList.length} sesi
                    ditandai selesai.{' '}
                    <button
                      type="button"
                      onClick={handleResetSubscription}
                      className="font-bold text-slate-400 underline transition-colors hover:text-slate-600"
                    >
                      Batalkan langganan
                    </button>
                  </p>
                )}
              </div>
            </div>

            {/* Hero Right Trainer Card */}
            <div className="flex">
              <div className="flex h-full w-full flex-col overflow-hidden rounded border border-slate-100 bg-white shadow-xl shadow-blue-100/40">
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-slate-100">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-center border-t border-slate-100 px-6 py-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-wide text-slate-400">
                        Langganan Materi Trainer
                      </p>
                      <p className="mt-0.5 text-2xl font-black text-slate-900">
                        {trainer.price}
                        <span className="text-xs font-semibold text-slate-400">
                          {' '}
                          / bulan
                        </span>
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-wide ${
                        isSubscribed
                          ? 'bg-emerald-50 text-emerald-600'
                          : 'bg-blue-50 text-blue-600'
                      }`}
                    >
                      {isSubscribed ? 'Terbuka' : 'Full Akses'}
                    </span>
                  </div>

                  <p className="mt-2.5 text-[11px] font-medium text-slate-400">
                    Akses penuh {trainer.sessionsList.length} sesi · Bisa berhenti
                    berlangganan kapan pun
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Session Materials Section */}
      <section id="materi" className="scroll-mt-24 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500">
                Kurikulum & Materi
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Materi {trainer.role} bersama {trainer.name}
              </h2>
              <p className="mt-3 text-base font-medium leading-relaxed text-slate-500">
                {trainer.sessionsList.length} sesi terstruktur mulai dari fondasi
                strategi hingga simulasi penuh.
              </p>
            </div>

            {!isSubscribed ? (
              <div className="flex flex-wrap items-center gap-3 rounded border border-blue-100 bg-[#f8fbff] px-4 py-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-blue-100 text-blue-600">
                  <Lock size={15} />
                </span>
                <p className="text-xs font-semibold text-slate-600">
                  Materi terkunci. Berlangganan untuk membuka semua sesi.
                </p>
                <Button size="sm" onClick={() => handleOpenSubscribe()}>
                  Berlangganan
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 rounded border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700">
                <CheckCircle2 size={16} />
                Langganan aktif — klik card mana saja untuk mulai belajar
              </div>
            )}
          </div>

          {/* Material Cards Grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trainer.sessionsList.map((session) => {
              const isCompleted = completedIds.includes(session.id);

              return (
                <article
                  key={session.id}
                  onClick={() =>
                    isSubscribed
                      ? setActiveSession(session)
                      : handleOpenSubscribe(session)
                  }
                  className="group flex h-full cursor-pointer flex-col overflow-hidden rounded border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50"
                >
                  {/* Trainer Photo + Session Banner */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={trainer.image}
                      alt={`${trainer.name} - ${session.label}`}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        !isSubscribed ? 'brightness-90' : ''
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/10 to-transparent" />

                    {/* Session Number Pill */}
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-slate-900/90 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-white backdrop-blur">
                      {session.label}
                    </span>

                    {/* Lock / Unlocked Status Pill */}
                    {!isSubscribed ? (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-black text-slate-700 shadow-sm backdrop-blur">
                        <Lock size={11} className="text-amber-500" />
                        Terkunci
                      </span>
                    ) : isCompleted ? (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-[10px] font-black text-white shadow-sm">
                        <CheckCircle2 size={11} />
                        Selesai
                      </span>
                    ) : (
                      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-50/95 px-2.5 py-1 text-[10px] font-black text-emerald-700 shadow-sm backdrop-blur">
                        <Unlock size={11} />
                        Terbuka
                      </span>
                    )}

                    {/* Duration & Format */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-bold text-white/90">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={12} />
                        {session.duration}
                      </span>
                      <span className="rounded bg-white/15 px-2 py-0.5 text-[10px] font-bold backdrop-blur-sm">
                        {session.format}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-[10px] font-black uppercase tracking-[0.14em] text-blue-500">
                      {trainer.role} · {session.label}
                    </p>

                    <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-600">
                      {session.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm font-medium leading-relaxed text-slate-500">
                      {session.description}
                    </p>

                    <div className="mt-4 mb-5 flex flex-wrap gap-1.5">
                      {session.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded border border-slate-100 bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-600"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      <div>
                        <p className="text-[9px] font-black uppercase tracking-wide text-slate-400">
                          Trainer
                        </p>
                        <p className="text-xs font-bold text-slate-800">
                          {trainer.name}
                        </p>
                      </div>

                      {!isSubscribed ? (
                        <span className="inline-flex items-center gap-1.5 rounded bg-slate-900 px-3.5 py-2 text-[11px] font-bold text-white transition-colors group-hover:bg-blue-600">
                          <Lock size={12} />
                          Buka Materi
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded bg-blue-500 px-3.5 py-2 text-[11px] font-bold text-white transition-colors group-hover:bg-blue-600">
                          <Play size={12} fill="currentColor" />
                          Mulai {session.label}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Other Trainers */}
      <section className="bg-[#f8fbff] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-block rounded-full border border-blue-100 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500 shadow-sm">
                Explore Trainers
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Private trainer lainnya
              </h2>
            </div>

            <Link
              href="/#private-trainers"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              Lihat semua trainer
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherTrainers.map((other) => (
              <Link
                key={other.id}
                href={`/trainers/${other.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={other.image}
                    alt={other.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-black text-slate-700 backdrop-blur">
                    <Star size={11} className="fill-amber-400 text-amber-400" />
                    {other.rating}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-600">
                    {other.name}
                  </h3>
                  <p className="mt-1 mb-4 text-xs font-bold text-blue-600">
                    {other.role}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-slate-500">
                    <span>{other.sessionsList.length} Sesi Materi</span>
                    <span className="inline-flex items-center gap-1 text-blue-600">
                      Lihat Detail
                      <ArrowUpRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Subscription Modal */}
      {isSubscribeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setIsSubscribeOpen(false)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsSubscribeOpen(false)}
              aria-label="Tutup modal langganan"
              className="absolute right-4 top-4 rounded p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            >
              <X size={18} />
            </button>

            <div className="border-b border-slate-100 bg-[#f8fbff] p-6">
              <div className="flex items-center gap-4">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="h-16 w-20 shrink-0 rounded border border-slate-200 object-cover"
                />
                <div>
                  <span className="inline-block rounded-full bg-blue-100 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wide text-blue-600">
                    Langganan Materi
                  </span>
                  <h3 className="mt-1 text-xl font-extrabold text-slate-900">
                    {trainer.name} · {trainer.role}
                  </h3>
                  {pendingSession && (
                    <p className="mt-0.5 text-xs font-semibold text-slate-500">
                      Untuk membuka:{' '}
                      <span className="text-slate-800">
                        {pendingSession.label} — {pendingSession.title}
                      </span>
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Pilih Paket Langganan
              </p>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setSelectedPlan('monthly')}
                  className={`rounded border p-4 text-left transition-all ${
                    selectedPlan === 'monthly'
                      ? 'border-blue-500 bg-blue-50/50 ring-2 ring-blue-500/20'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <p className="text-[10px] font-black uppercase tracking-wide text-blue-600">
                    Bulanan
                  </p>
                  <p className="mt-1 text-lg font-black text-slate-900">
                    {trainer.price}
                    <span className="text-xs font-semibold text-slate-400">
                      /bln
                    </span>
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    Akses semua {trainer.sessionsList.length} sesi selama 30 hari
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedPlan('quarterly')}
                  className={`relative rounded border p-4 text-left transition-all ${
                    selectedPlan === 'quarterly'
                      ? 'border-blue-500 bg-blue-50/50 ring-2 ring-blue-500/20'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className="absolute right-3 top-3 rounded bg-emerald-500 px-2 py-0.5 text-[9px] font-black uppercase text-white">
                    Hemat 20%
                  </span>
                  <p className="text-[10px] font-black uppercase tracking-wide text-blue-600">
                    3 Bulan
                  </p>
                  <p className="mt-1 text-lg font-black text-slate-900">
                    Rp 359.000
                    <span className="text-xs font-semibold text-slate-400">
                      /3 bln
                    </span>
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    Akses penuh + latihan intensif 90 hari
                  </p>
                </button>
              </div>

              <ul className="mt-5 space-y-2 rounded border border-slate-100 bg-slate-50 p-4 text-xs font-semibold text-slate-600">
                {trainer.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check size={14} className="shrink-0 text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <Button
                  size="lg"
                  onClick={handleConfirmSubscribe}
                  className="flex-1 py-3"
                >
                  <Sparkles size={16} />
                  Aktifkan Langganan Sekarang
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setIsSubscribeOpen(false)}
                  className="px-6 py-3"
                >
                  Nanti
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Active Session Material Modal */}
      {activeSession && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveSession(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded border border-slate-200 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveSession(null)}
              aria-label="Tutup materi sesi"
              className="absolute right-4 top-4 z-10 rounded bg-white/90 p-1.5 text-slate-600 shadow-sm transition-colors hover:bg-white hover:text-slate-900"
            >
              <X size={18} />
            </button>

            <div className="grid border-b border-slate-100 bg-[#f8fbff] sm:grid-cols-[220px_1fr]">
              <div className="aspect-[4/3] overflow-hidden bg-slate-100 sm:aspect-auto sm:h-full">
                <img
                  src={trainer.image}
                  alt={`${trainer.name} - ${activeSession.label}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-slate-900 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-white">
                    {activeSession.label}
                  </span>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-blue-600">
                    {activeSession.duration} · {activeSession.format}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-extrabold leading-snug text-slate-900">
                  {activeSession.title}
                </h3>
                <p className="mt-1 text-xs font-bold text-blue-600">
                  Bersama {trainer.name} — {trainer.role}
                </p>
              </div>
            </div>

            <div className="space-y-6 p-6">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                  Ringkasan Materi
                </h4>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">
                  {activeSession.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">
                  Poin Utama yang Dipelajari
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeSession.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 rounded border border-slate-100 bg-slate-50/70 p-3 text-sm font-semibold text-slate-700"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-600">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded border border-blue-100 bg-[#f8fbff] p-4">
                <p className="text-[10px] font-black uppercase tracking-wider text-blue-600">
                  Latihan Mandiri {activeSession.label}
                </p>
                <p className="mt-1.5 text-sm font-semibold leading-relaxed text-slate-700">
                  {activeSession.practicePrompt}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <Button
                  variant={
                    completedIds.includes(activeSession.id)
                      ? 'secondary'
                      : 'primary'
                  }
                  size="md"
                  onClick={() => toggleSessionCompleted(activeSession.id)}
                >
                  <CheckCircle2 size={16} />
                  {completedIds.includes(activeSession.id)
                    ? 'Ditandai Selesai'
                    : 'Tandai Sesi Selesai'}
                </Button>

                {nextSession ? (
                  <Button
                    variant="dark"
                    size="md"
                    onClick={() => setActiveSession(nextSession)}
                  >
                    Lanjut ke {nextSession.label}
                    <ArrowRight size={15} />
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    size="md"
                    onClick={() => setActiveSession(null)}
                  >
                    Tutup
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
