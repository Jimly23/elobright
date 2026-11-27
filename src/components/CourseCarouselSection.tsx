"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '@/src/components/ui/Button';
import CourseCard from '@/src/components/Courses/CourseCard';
import { COURSES } from '@/src/constants/courses';

export default function CourseCarouselSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left'
        ? scrollLeft - clientWidth
        : scrollLeft + clientWidth;

      scrollRef.current.scrollTo({
        left: scrollTo,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-4">
            <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-500 text-xs font-bold rounded-full border border-blue-100">
              Best English Courses
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900 tracking-tight">
              Grow your English skill
            </h2>
            <p className="max-w-xl text-base font-medium text-slate-500">
              Structured courses with clear outcomes, real practice, and feedback
              from experienced teachers.
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center gap-3">
            <Link
              href="/learning"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700"
            >
              View all courses <ArrowRight size={15} />
            </Link>
            <Button
              onClick={() => scroll('left')}
              variant="ghost"
              size="iconLg"
              className="w-12 h-12 border border-gray-200 text-slate-400 hover:bg-slate-900 hover:text-white"
            >
              <ChevronLeft size={24} />
            </Button>
            <Button
              onClick={() => scroll('right')}
              variant="dark"
              size="iconLg"
              className="w-12 h-12 shadow-lg"
            >
              <ChevronRight size={24} />
            </Button>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          <style jsx>{`
            .no-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          {COURSES.map((course) => (
            <div
              key={course.slug}
              className="min-w-[300px] sm:min-w-[340px] md:min-w-[380px] snap-start"
            >
              <CourseCard course={course} className="h-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
