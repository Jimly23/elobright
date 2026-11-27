import Link from 'next/link';
import {
  ArrowRight,
  FileText,
  GraduationCap,
  Headphones,
  Mic,
} from 'lucide-react';

const avatars = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop',
];

const skillIcons = [
  { icon: FileText, color: 'text-blue-600', rotate: '-rotate-3' },
  { icon: GraduationCap, color: 'text-indigo-500', rotate: 'rotate-2' },
  { icon: Mic, color: 'text-sky-500', rotate: '-rotate-2' },
  { icon: Headphones, color: 'text-emerald-500', rotate: 'rotate-3' },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#f7f9fc]">
      {/* Subtle background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#e8f0ff_0%,_transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(#dbe4f0_1px,transparent_1px)] [background-size:26px_26px] opacity-40" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-6 pb-20 pt-16 text-center md:pb-28 md:pt-24">
        {/* Social proof badge */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
          <div className="flex -space-x-2">
            {avatars.map((avatar, index) => (
              <img
                key={avatar}
                src={avatar}
                alt={`Pelajar Elobright ${index + 1}`}
                loading="lazy"
                className="h-7 w-7 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>
          <span className="text-[11px] font-semibold text-slate-600">
            <span className="font-black text-slate-900">10.000+</span> pelajar
            tersertifikasi
          </span>
        </div>

        {/* Headline */}
        <h1 className="mx-auto mt-8 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
          Cara baru
          <span className="mx-1.5 inline-flex -translate-y-1 items-center gap-1.5 align-middle md:mx-2 md:gap-2">
            {skillIcons.map((item, index) => (
              <span
                key={index}
                className={`inline-flex h-10 w-10 items-center justify-center rounded border border-slate-200 bg-white shadow-[0_6px_16px_rgba(15,23,42,0.08)] md:h-12 md:w-12 ${item.rotate}`}
              >
                <item.icon
                  className={`h-5 w-5 md:h-6 md:w-6 ${item.color}`}
                  strokeWidth={2.2}
                />
              </span>
            ))}
          </span>
          belajar bahasa Inggris. Kamu tidak pernah berhenti berkembang.
        </h1>

        {/* Description */}
        <p className="mx-auto mt-7 max-w-2xl text-base font-medium leading-relaxed text-slate-500 md:text-lg">
          Tes sekali. Elobright menilai reading, listening, writing, dan
          speaking-mu, menyusun sertifikat personal, dan melacak progres di
          setiap perangkat — sesuai jadwalmu.
        </p>

        {/* CTA */}
        <div className="mt-9 flex flex-col items-center">
          <Link
            href="/english-test"
            className="group inline-flex items-center gap-2 rounded bg-blue-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-200 transition-colors hover:bg-blue-600"
          >
            Mulai tes pertamamu
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
          <p className="mt-4 text-xs font-medium text-slate-400">
            Tanpa kartu kredit. Setup hanya butuh satu menit.
          </p>
        </div>
      </div>
    </section>
  );
}
