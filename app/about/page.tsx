import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Users,
} from 'lucide-react';
import Navbar from '@/src/components/Navbar';
import FooterSection from '@/src/components/FooterSection';
import HeroSection from '@/src/components/About/HeroSection';

export const metadata: Metadata = {
  title: 'About | Elobright',
  description:
    'Elobright adalah platform kursus bahasa Inggris online dengan kurikulum terstruktur, persiapan TOEFL & IELTS, dan private coaching.',
};

const pillars = [
  {
    icon: BookOpen,
    title: 'Kursus terstruktur',
    description:
      'Pelajaran bertahap dari pemula sampai mahir, dengan latihan di setiap konsep agar materi benar-benar menempel.',
    href: '/learning',
    cta: 'Lihat kursus',
  },
  {
    icon: GraduationCap,
    title: 'Persiapan tes',
    description:
      'Simulasi TOEFL dan IELTS dengan penilaian dan feedback yang meniru ujian aslinya, plus strategi per section.',
    href: '/english-test',
    cta: 'Coba tes gratis',
  },
  {
    icon: Users,
    title: 'Private coaching',
    description:
      'Sesi one-on-one yang dibangun sesuai tujuan, level, dan jadwal kamu, bersama trainer berpengalaman.',
    href: '/english-club',
    cta: 'Kenali trainer',
  },
];

const principles = [
  {
    title: 'Praktik dulu',
    description:
      'Sedikit teori, banyak latihan. Setiap sesi diakhiri dengan sesuatu yang bisa langsung kamu pakai.',
  },
  {
    title: 'Feedback yang jelas',
    description:
      'Kami menunjukkan apa yang sudah bagus dan bagian mana yang perlu diperbaiki, tanpa membuat bingung.',
  },
  {
    title: 'Fleksibel',
    description:
      'Belajar sesuai ritme kamu. Materi bisa diulang kapan saja, dan kelas privat menyesuaikan jadwal.',
  },
  {
    title: 'Tujuan nyata',
    description:
      'Entah untuk kuliah, karier, atau percakapan sehari-hari, latihan selalu diarahkan ke hasil yang nyata.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <HeroSection />

      {/* Our story */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600">
                Cerita kami
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Jalan yang lebih jelas menuju percaya diri.
              </h2>
            </div>

            <div>
              <div className="space-y-5 text-base font-medium leading-relaxed text-slate-600 md:text-lg">
                <p>
                  Elobright adalah platform kursus bahasa Inggris online yang
                  dirancang untuk membantu kamu menguasai bahasa Inggris dengan
                  cara yang efektif, fleksibel, dan menyenangkan. Kurikulum yang
                  terstruktur dan pendampingan dari instruktur berpengalaman
                  membuat setiap materi mudah dipahami dan langsung bisa
                  dipraktikkan — baik untuk kehidupan sehari-hari maupun dunia
                  profesional.
                </p>
                <p>
                  Selain kursus reguler, Elobright menyediakan persiapan TOEFL
                  dan IELTS yang komprehensif: modul latihan soal, simulasi tes,
                  serta bimbingan intensif dari instruktur tersertifikasi. Kami
                  percaya bahwa kemajuan terbaik datang dari latihan yang
                  konsisten, feedback yang jujur, dan tujuan yang jelas.
                </p>
              </div>

              <blockquote className="mt-8 border-l-2 border-blue-500 pl-5">
                <p className="text-lg font-semibold leading-relaxed text-slate-900 md:text-xl">
                  “Setiap pelajaran harus membawa kamu selangkah lebih dekat ke
                  tujuan yang nyata.”
                </p>
                <footer className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                  Filosofi Elobright
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-[#fafafa] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600">
                Apa yang kami lakukan
              </p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Satu platform, tiga cara untuk berkembang.
              </h2>
            </div>
            <p className="max-w-sm text-sm font-medium leading-relaxed text-slate-500">
              Mulai dari fondasi, siapkan tes, atau latih kemampuan spesifik
              bersama trainer — semuanya dalam satu tempat.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="group flex h-full flex-col rounded border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-slate-300 hover:shadow-sm"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded bg-slate-50 text-slate-700 transition-colors group-hover:bg-blue-50 group-hover:text-blue-600">
                  <pillar.icon size={20} />
                </span>

                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 flex-1 text-sm font-medium leading-relaxed text-slate-500">
                  {pillar.description}
                </p>

                <Link
                  href={pillar.href}
                  className="mt-6 inline-flex w-fit items-center gap-1.5 text-xs font-bold text-slate-900 transition-colors hover:text-blue-600"
                >
                  {pillar.cta}
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we teach */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-600">
              Cara kami mengajar
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Prinsip sederhana, diterapkan konsisten.
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-slate-500">
              Kami tidak menambah fitur hanya agar terlihat lengkap. Setiap
              bagian dari pengalaman belajar punya alasan yang jelas.
            </p>
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle, index) => (
              <div
                key={principle.title}
                className="border-t border-slate-200 pt-5"
              >
                <span className="text-xs font-black tracking-wide text-slate-300">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded bg-slate-900 px-8 py-14 md:px-16">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px]" />
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-500/20 blur-[90px]" />
            </div>

            <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blue-400">
                  Mulai hari ini
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
                  Tujuan bahasa Inggris berikutnya dimulai di sini.
                </h2>
                <p className="mt-3 text-sm font-medium leading-relaxed text-slate-400 md:text-base">
                  Bergabung dengan ribuan pelajar yang sudah melangkah lebih
                  percaya diri bersama Elobright.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/signup"
                  className="group inline-flex items-center justify-center gap-2 rounded bg-white px-6 py-3.5 text-sm font-bold text-slate-900 transition-colors hover:bg-slate-100"
                >
                  Mulai belajar
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
                <Link
                  href="/learning"
                  className="inline-flex items-center justify-center gap-2 rounded border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  Lihat kursus
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FooterSection />
    </>
  );
}
