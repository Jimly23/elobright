import Link from 'next/link';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  MessageSquare,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import Button from '@/src/components/ui/Button';

const clubHighlights = [
  {
    icon: CalendarCheck,
    title: 'Weekly live sessions',
    description: 'Every Tuesday & Saturday, 7 PM WIB',
  },
  {
    icon: Users,
    title: 'Small groups, real practice',
    description: 'Maximum 6 learners per room',
  },
  {
    icon: MessageSquare,
    title: 'Coach feedback',
    description: 'Personal notes after every session',
  },
];

const members = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop',
];

const EloClubSection = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded border border-slate-100 bg-gradient-to-br from-[#f8fbff] via-white to-blue-50 shadow-xl shadow-blue-100/40">
          {/* Decoration */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-blue-200/40 blur-[100px]" />
            <div className="absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-indigo-200/30 blur-[90px]" />
            <div className="absolute inset-0 bg-[radial-gradient(#dbeafe_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />
          </div>

          <div className="relative grid lg:grid-cols-2">
            {/* Copy */}
            <div className="p-8 md:p-12 lg:p-14">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500 shadow-sm">
                <Sparkles size={13} />
                Our English Club
              </span>

              <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                Join our Elo Club
              </h2>

              <p className="mt-4 max-w-md text-base font-medium leading-relaxed text-slate-500">
                Practise speaking every week with friendly learners and coaches.
                No pressure, no perfect grammar required — just real
                conversations that build your confidence.
              </p>

              <div className="mt-8 space-y-3">
                {clubHighlights.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded border border-white/80 bg-white/80 p-3.5 shadow-sm backdrop-blur"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-600">
                      <item.icon size={17} />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/english-club">
                  <Button size="lg">
                    Join Club Now
                    <ArrowRight size={18} />
                  </Button>
                </Link>
                <Link
                  href="/english-club"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 transition-colors hover:text-blue-600"
                >
                  See what is inside
                  <ArrowRight size={15} />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-200/70 pt-6">
                <div className="flex -space-x-2">
                  {members.map((avatar, index) => (
                    <img
                      key={avatar}
                      src={avatar}
                      alt={`Elo Club member ${index + 1}`}
                      loading="lazy"
                      className="h-9 w-9 rounded-full border-2 border-white object-cover"
                    />
                  ))}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-blue-500 text-[9px] font-black text-white">
                    +1k
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, index) => (
                      <Star
                        key={index}
                        size={12}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    1,200+ learners already joined
                  </p>
                </div>
              </div>
            </div>

            {/* Visual */}
            <div className="relative min-h-[320px] lg:min-h-full">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop"
                alt="Elo Club members practising English together"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent lg:bg-gradient-to-l lg:from-transparent lg:via-transparent lg:to-transparent" />

              <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50/95 px-3 py-1.5 text-[10px] font-black uppercase tracking-wide text-emerald-600 shadow-sm backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                Free to join
              </span>

              <div className="absolute bottom-5 left-5 right-5 rounded border border-white/60 bg-white/95 p-4 shadow-xl backdrop-blur sm:right-auto sm:max-w-xs">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-600">
                    <CalendarCheck size={18} />
                  </span>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-wide text-slate-400">
                      Next session
                    </p>
                    <p className="text-sm font-bold text-slate-900">
                      Tuesday · 7:00 PM WIB
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3 text-[11px] font-semibold text-slate-500">
                  <Check size={13} className="text-emerald-500" />
                  Beginner friendly · speaking only
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EloClubSection;
