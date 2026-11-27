import Link from 'next/link';
import { ArrowRight, BookOpen, Clock, Star } from 'lucide-react';
import { Course } from '@/src/constants/courses';

interface CourseCardProps {
  course: Course;
  className?: string;
}

export default function CourseCard({ course, className = '' }: CourseCardProps) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className={`group flex h-full flex-col overflow-hidden rounded border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-100/50 ${className}`}
    >
      {/* Cover */}
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] font-black uppercase tracking-[0.14em] text-blue-500">
            {course.category}
          </p>

          <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-slate-600">
            <Star size={11} className="fill-amber-400 text-amber-400" />
            {course.rating}
            <span className="font-medium text-slate-400">
              ({course.reviews})
            </span>
          </span>
        </div>

        <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-600">
          {course.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm font-medium leading-relaxed text-slate-500">
          {course.summary}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-600">
            {course.level}
          </span>
          {course.badge && (
            <span className="rounded bg-blue-50 px-2 py-1 text-[10px] font-bold text-blue-600">
              {course.badge}
            </span>
          )}
        </div>

        <div className="mb-5 mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-bold uppercase tracking-wide text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen size={13} /> {course.lessons} lessons
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} /> {course.duration}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="text-base font-black text-slate-900">
            {course.price}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600">
            View course
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
