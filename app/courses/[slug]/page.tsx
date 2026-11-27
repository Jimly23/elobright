import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  GraduationCap,
  Play,
  Star,
  Users,
} from 'lucide-react';
import Navbar from '@/src/components/Navbar';
import FooterSection from '@/src/components/FooterSection';
import CourseCard from '@/src/components/Courses/CourseCard';
import Button from '@/src/components/ui/Button';
import {
  COURSES,
  getCourseBySlug,
  getRelatedCourses,
} from '@/src/constants/courses';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    return { title: 'Course not found | Elobright' };
  }

  return {
    title: `${course.title} | Elobright`,
    description: course.summary,
  };
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  const relatedCourses = getRelatedCourses(slug);

  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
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
              <Link href="/learning" className="transition-colors hover:text-blue-600">
                Courses
              </Link>
              <ChevronRight size={13} />
              <span className="truncate text-slate-600">{course.title}</span>
            </nav>

            <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              {/* Copy */}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-blue-600">
                    {course.category}
                  </span>
                  <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[10px] font-black uppercase tracking-wide text-slate-500">
                    {course.level}
                  </span>
                  {course.badge && (
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-[10px] font-black uppercase tracking-wide text-white">
                      {course.badge}
                    </span>
                  )}
                </div>

                <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">
                  {course.title}
                </h1>

                <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-500">
                  {course.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-2">
                    <span className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, index) => (
                        <Star
                          key={index}
                          size={14}
                          className={
                            index < Math.round(course.rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'fill-slate-200 text-slate-200'
                          }
                        />
                      ))}
                    </span>
                    <span className="font-bold text-slate-800">{course.rating}</span>
                    <span className="font-medium text-slate-400">
                      ({course.reviews} reviews)
                    </span>
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <Users size={15} className="text-blue-500" />
                    {course.students} students
                  </span>
                </div>

                <div className="mt-8 flex items-center gap-3 border-t border-slate-200/70 pt-6">
                  <img
                    src={course.instructor.avatar}
                    alt={course.instructor.name}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {course.instructor.name}
                    </p>
                    <p className="text-xs font-semibold text-slate-400">
                      {course.instructor.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Purchase card */}
              <div className="lg:sticky lg:top-24">
                <div className="overflow-hidden rounded border border-slate-100 bg-white shadow-xl shadow-blue-100/40">
                  <div className="relative aspect-video overflow-hidden bg-slate-100">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-wide text-slate-400">
                          Full access
                        </p>
                        <p className="text-2xl font-black text-slate-900">
                          {course.price}
                        </p>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-emerald-600">
                        Lifetime
                      </span>
                    </div>

                    <div className="mt-5 space-y-2.5 text-sm font-semibold text-slate-500">
                      <p className="flex items-center gap-2">
                        <BookOpen size={15} className="text-blue-500" />
                        {course.lessons} lessons
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock size={15} className="text-blue-500" />
                        {course.duration} of video
                      </p>
                      <p className="flex items-center gap-2">
                        <GraduationCap size={15} className="text-blue-500" />
                        Certificate on completion
                      </p>
                    </div>

                    <Link href="/signup" className="mt-6 block">
                      <Button size="lg" className="w-full">
                        Enroll now <ArrowRight size={18} />
                      </Button>
                    </Link>
                    <Link href="#curriculum" className="mt-3 block">
                      <Button variant="secondary" size="lg" className="w-full">
                        Preview syllabus
                      </Button>
                    </Link>

                    <p className="mt-4 text-center text-[11px] font-medium text-slate-400">
                      30-day access guarantee · Cancel anytime
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Outcomes */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <span className="inline-block rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500">
                  What you will learn
                </span>
                <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                  Skills you can use right away
                </h2>
                <p className="mt-4 text-base font-medium leading-relaxed text-slate-500">
                  {course.description}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {course.outcomes.map((outcome) => (
                  <div
                    key={outcome}
                    className="flex gap-3 rounded border border-slate-100 bg-white p-5 shadow-sm"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-blue-50 text-blue-600">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    <p className="text-sm font-semibold leading-relaxed text-slate-600">
                      {outcome}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum */}
        <section id="curriculum" className="scroll-mt-24 bg-[#f8fbff] py-20">
          <div className="mx-auto max-w-4xl px-6">
            <div className="text-center">
              <span className="inline-block rounded-full border border-blue-100 bg-white px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500">
                Course curriculum
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                What is inside
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-base font-medium text-slate-500">
                {course.curriculum.length} modules · {course.lessons} lessons ·{' '}
                {course.duration} total
              </p>
            </div>

            <div className="mt-10 space-y-4">
              {course.curriculum.map((module, moduleIndex) => (
                <details
                  key={module.title}
                  className="group overflow-hidden rounded border border-slate-100 bg-white shadow-sm"
                  open={moduleIndex === 0}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-slate-50/60">
                    <div className="flex items-center gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-blue-50 text-sm font-black text-blue-600">
                        {String(moduleIndex + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-slate-900">
                          {module.title}
                        </p>
                        <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                          {module.lessons.length} lessons
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      size={18}
                      className="shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                    />
                  </summary>

                  <ul className="border-t border-slate-100 px-6 py-2">
                    {module.lessons.map((lesson) => (
                      <li
                        key={lesson.title}
                        className="flex items-center justify-between gap-4 border-b border-slate-50 py-3 last:border-none"
                      >
                        <span className="flex items-center gap-2.5 text-sm font-medium text-slate-600">
                          <Play size={12} className="text-blue-500" fill="currentColor" />
                          {lesson.title}
                        </span>
                        <span className="shrink-0 text-xs font-semibold text-slate-400">
                          {lesson.duration}
                        </span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Related courses */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="inline-block rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500">
                  Keep learning
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                  Related courses
                </h2>
              </div>
              <Link
                href="/learning"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700"
              >
                View all courses <ArrowRight size={15} />
              </Link>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedCourses.map((related) => (
                <CourseCard key={related.slug} course={related} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-white pb-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="relative overflow-hidden rounded bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 px-8 py-14 text-center shadow-2xl shadow-blue-200 md:px-16">
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
                <div className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-white/10" />
              </div>

              <div className="relative z-10 mx-auto max-w-xl">
                <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                  Ready to start this course?
                </h2>
                <p className="mt-3 text-base font-medium text-blue-100">
                  Join thousands of learners and take your English to the next level.
                </p>
                <Link href="/signup" className="mt-8 inline-block">
                  <Button size="lg" className="bg-white text-slate-900 hover:bg-blue-50">
                    Get Access <ArrowRight size={18} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterSection />
    </>
  );
}
