import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/src/components/Navbar";
import FooterSection from "@/src/components/FooterSection";
import {
  ArrowRight,
  Calendar,
  Check,
  Headphones,
  Mic2,
  Sparkles,
  Star,
  Trophy,
  Users,
  Video,
} from "lucide-react";

export const metadata: Metadata = {
  title: "English Club | Elobright",
  description:
    "Join the Elobright English Club: weekly speaking circles, pronunciation clinics, debate nights, and study buddy matching.",
};

const WHATSAPP_GROUP_URL = "https://chat.whatsapp.com/ElobrightEnglishClub";

const WhatsAppIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const stats = [
  { value: "2,400+", label: "Active members" },
  { value: "12", label: "Meetups per month" },
  { value: "48", label: "Countries represented" },
  { value: "4.9", label: "Member rating" },
];

const activities = [
  {
    title: "Weekly Speaking Circle",
    description:
      "Small-group conversations every Saturday. A host keeps the discussion flowing, so nobody gets stuck.",
    tag: "Every Saturday",
    icon: Mic2,
    image:
      "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Pronunciation Clinic",
    description:
      "Bring a tricky word or record a short clip. Coaches break down the sounds and give quick drills.",
    tag: "Tue & Thu",
    icon: Headphones,
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Debate Night",
    description:
      "Pick a side, build an argument, and defend it in English. Friendly competition, real speaking practice.",
    tag: "Last Friday",
    icon: Trophy,
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Study Buddy Matching",
    description:
      "Get paired with a member at a similar level and practice together between live sessions.",
    tag: "Anytime",
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop",
  },
];

const steps = [
  {
    title: "Join the group",
    description:
      "Tap the WhatsApp button and introduce yourself in the welcome thread. It takes less than a minute.",
  },
  {
    title: "Pick a session",
    description:
      "Choose the activity that fits your level and schedule — speaking, pronunciation, or debate.",
  },
  {
    title: "Practice and grow",
    description:
      "Show up, speak, and get feedback. Members say confidence grows after just three sessions.",
  },
];

const testimonials = [
  {
    quote:
      "I used to freeze when speaking. The Saturday circle gave me a safe place to make mistakes — now I lead a discussion group at work.",
    name: "Alya Prameswari",
    role: "IELTS learner",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  },
  {
    quote:
      "The pronunciation clinic fixed sounds I had struggled with for years. Short, practical, and genuinely fun.",
    name: "Rizky Aditya",
    role: "TOEFL learner",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
  },
  {
    quote:
      "My study buddy and I practice every Tuesday. Having someone who expects you to show up changes everything.",
    name: "Nadia Putri",
    role: "University student",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
  },
];

const JoinWhatsAppButton = ({ className = "" }: { className?: string }) => (
  <a
    href={WHATSAPP_GROUP_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`group inline-flex items-center justify-center gap-2.5 rounded bg-[#25D366] px-8 py-4 text-base font-bold text-white shadow-lg shadow-emerald-200 transition-all hover:-translate-y-0.5 hover:bg-[#1EBE5B] active:scale-95 ${className}`}
  >
    <WhatsAppIcon className="h-5 w-5" />
    Join WhatsApp Group
    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
  </a>
);

export default function EnglishClubPage() {
  return (
    <div className="min-h-screen bg-white selection:bg-blue-100 selection:text-blue-900">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f8fbff] pt-16 pb-24">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-[420px] w-[420px] rounded-full bg-blue-200/40 blur-[120px]" />
          <div className="absolute -right-20 top-24 h-[360px] w-[360px] rounded-full bg-emerald-200/30 blur-[110px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#dbeafe_1px,transparent_1px)] [background-size:24px_24px] opacity-50" />
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1.02fr_0.98fr]">
          {/* Copy */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 shadow-sm">
              <Users size={14} className="text-blue-500" />
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-600">
                Elobright English Club
              </span>
            </div>

            <h1 className="mt-7 text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-900 md:text-6xl">
              Practice English with people who keep you going
            </h1>

            <p className="mt-6 max-w-xl text-base font-medium leading-relaxed text-slate-500 md:text-lg">
              Weekly speaking sessions, pronunciation coaching, and a friendly
              community of learners from 48 countries. No pressure, just practice.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <JoinWhatsAppButton className="w-full sm:w-auto" />
              <Link
                href="#activities"
                className="inline-flex w-full items-center justify-center gap-2 rounded border border-slate-200 bg-white px-8 py-4 text-base font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:bg-slate-50 active:scale-95 sm:w-auto"
              >
                See weekly activities
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <div className="flex -space-x-3">
                {testimonials.map((member) => (
                  <img
                    key={member.name}
                    src={member.avatar}
                    alt={member.name}
                    loading="lazy"
                    className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
                  />
                ))}
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-blue-500 text-[10px] font-black text-white shadow-sm">
                  2.4k
                </span>
              </div>
              <div>
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs font-semibold text-slate-500">
                  2,400+ members already joined
                </p>
              </div>
            </div>
          </div>

          {/* Community collage */}
          <div className="relative mx-auto w-full max-w-lg">
            <div className="relative overflow-hidden rounded border-4 border-white bg-slate-100 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.35)]">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
                alt="Elobright members practicing English together"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded bg-white/95 px-4 py-3 backdrop-blur">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded bg-emerald-100 text-emerald-600">
                    <Video size={16} />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                      Live now
                    </p>
                    <p className="text-xs font-bold text-slate-800">
                      Speaking Circle · 128 online
                    </p>
                  </div>
                </div>
                <span className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-black text-emerald-600">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  LIVE
                </span>
              </div>
            </div>

            <div className="absolute -right-3 -top-6 w-32 overflow-hidden rounded border-4 border-white shadow-xl sm:-right-8 sm:w-44">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=600&auto=format&fit=crop"
                alt="Members chatting after a session"
                className="aspect-square w-full object-cover"
              />
            </div>

            <div className="absolute -bottom-7 -left-3 rounded border border-slate-100 bg-white px-4 py-3 shadow-xl sm:-left-8">
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                Next meetup
              </p>
              <p className="text-xs font-black text-slate-800">
                Sat, 7:00 PM · Speaking Circle
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-[10px] font-bold text-blue-500">
                <Calendar size={11} /> Free for all members
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded border border-slate-100 bg-slate-100 shadow-sm md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white px-6 py-7 text-center">
                <p className="text-3xl font-black tracking-tight text-slate-900">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section id="activities" className="scroll-mt-24 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500">
              Weekly Activities
            </span>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              There is always something to join
            </h2>
            <p className="mt-4 text-base font-medium text-slate-500">
              Every session is hosted by an Elobright coach or a trained community
              member, and every level is welcome.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <article
                  key={activity.title}
                  className="group overflow-hidden rounded border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={activity.image}
                      alt={activity.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-slate-700 backdrop-blur">
                      {activity.tag}
                    </span>
                  </div>

                  <div className="flex gap-4 p-6">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-500 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">
                        {activity.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-500">
                        {activity.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#f8fbff] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-blue-100 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500">
              How it works
            </span>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Three steps to your first session
            </h2>
          </div>

          <div className="relative mt-14 grid gap-6 md:grid-cols-3">
            <div className="pointer-events-none absolute left-[16%] right-[16%] top-8 hidden border-t-2 border-dashed border-blue-200 md:block" />

            {steps.map((step, index) => (
              <div
                key={step.title}
                className="relative rounded border border-slate-100 bg-white p-7 shadow-sm"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded bg-blue-500 text-xl font-black text-white shadow-lg shadow-blue-200">
                  {index + 1}
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500">
              Member stories
            </span>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Confidence grows here
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="flex h-full flex-col justify-between rounded border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-100/40"
              >
                <div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm font-medium leading-relaxed text-slate-600">
                    “{testimonial.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    loading="lazy"
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {testimonial.name}
                    </p>
                    <p className="text-xs font-semibold text-slate-400">
                      {testimonial.role}
                    </p>
                  </div>
                  <span className="ml-auto flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                    <Check size={14} strokeWidth={3} />
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="bg-white pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="relative overflow-hidden rounded bg-gradient-to-br from-[#25D366] via-emerald-600 to-teal-700 px-8 py-16 text-center shadow-2xl shadow-emerald-200 md:px-16">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
              <div className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-white/10" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.25)_1px,transparent_0)] [background-size:22px_22px] opacity-40" />
            </div>

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded bg-white text-[#25D366] shadow-lg">
                <WhatsAppIcon className="h-9 w-9" />
              </span>

              <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white md:text-5xl">
                Join our WhatsApp group
              </h2>
              <p className="mt-4 text-base font-medium text-emerald-50">
                Get the weekly schedule, ask questions, and find a study buddy.
                Free to join — no spam, just practice.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={WHATSAPP_GROUP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded bg-white px-8 py-4 text-base font-bold text-emerald-700 shadow-lg transition-all hover:-translate-y-0.5 hover:bg-emerald-50 active:scale-95 sm:w-auto"
                >
                  <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
                  Join WhatsApp Group
                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </a>
                <Link
                  href="/signup"
                  className="inline-flex w-full items-center justify-center gap-2 rounded border border-white/40 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur transition-all hover:bg-white/20 active:scale-95 sm:w-auto"
                >
                  Create free account
                </Link>
              </div>

              <p className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-bold uppercase tracking-wide text-emerald-100">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles size={12} /> 2,400+ members
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users size={12} /> All levels welcome
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={12} /> Weekly schedule
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <FooterSection />
    </div>
  );
}
