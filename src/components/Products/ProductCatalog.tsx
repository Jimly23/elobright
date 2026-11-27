'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Check,
  Gamepad2,
  Play,
  Star,
  Users,
} from 'lucide-react';
import Button from '@/src/components/ui/Button';
import { PRODUCTS, Product, ProductCategory } from '@/src/constants/products';

type FilterKey = 'all' | ProductCategory;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Products' },
  { key: 'ebook', label: 'Ebooks' },
  { key: 'game', label: 'Games' },
];

function EbookArtwork({ product }: { product: Product }) {
  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden rounded bg-gradient-to-br ${product.accent} p-5 transition-transform duration-300 group-hover:-translate-y-2`}
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
      <div className="absolute -bottom-14 -left-10 h-44 w-44 rounded-full bg-black/10" />

      <div className="relative flex h-full items-center justify-center">
        <div className="relative flex h-[90%] w-[60%] max-w-[170px] flex-col justify-between overflow-hidden rounded-l-md rounded-r-xl bg-white p-4 shadow-2xl">
          <div className="absolute inset-y-0 left-0 w-2 bg-slate-900/10" />
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-black uppercase tracking-[0.16em] text-slate-400">
              Elobright
            </span>
            <BookOpen size={12} className="text-slate-300" />
          </div>
          <div>
            <p className="text-[9px] font-bold uppercase tracking-widest text-blue-500">
              {product.level}
            </p>
            <p className="mt-0.5 text-xl font-black leading-none text-slate-900">
              {product.coverLabel}
            </p>
            <p className="mt-1 text-[9px] font-semibold leading-tight text-slate-400">
              {product.tagline}
            </p>
          </div>
          <div className="space-y-1">
            <div className="h-1 w-full rounded-full bg-slate-100" />
            <div className="h-1 w-4/5 rounded-full bg-slate-100" />
            <div className="h-1 w-2/3 rounded-full bg-slate-100" />
          </div>
        </div>
      </div>

      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[9px] font-black uppercase tracking-wide text-slate-800 shadow-sm">
        PDF Ebook
      </span>
    </div>
  );
}

function GameArtwork({ product }: { product: Product }) {
  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden rounded bg-gradient-to-br ${product.accent} p-5 transition-transform duration-300 group-hover:-translate-y-2`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.35)_1px,transparent_0)] [background-size:18px_18px] opacity-50" />

      <div className="relative flex h-full flex-col justify-between text-white">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-white/20 px-3 py-1 text-[9px] font-black uppercase tracking-wide backdrop-blur">
            {product.level}
          </span>
          <div className="flex h-10 w-10 items-center justify-center rounded bg-white/20 backdrop-blur">
            <Gamepad2 size={20} />
          </div>
        </div>

        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-white/70">
            Elobright Game
          </p>
          <p className="mt-1 text-2xl font-black leading-tight">{product.coverLabel}</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex -space-x-1.5">
            <span className="h-5 w-5 rounded-full border-2 border-white/60 bg-white/40" />
            <span className="h-5 w-5 rounded-full border-2 border-white/60 bg-white/30" />
            <span className="h-5 w-5 rounded-full border-2 border-white/60 bg-white/20" />
          </div>
          <span className="text-[10px] font-bold text-white/80">
            {product.learners} playing
          </span>
          <span className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition-transform duration-300 group-hover:scale-110">
            <Play size={14} fill="currentColor" className="ml-0.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col">
      <div className="relative">
        {product.category === 'ebook' ? (
          <EbookArtwork product={product} />
        ) : (
          <GameArtwork product={product} />
        )}

        {product.badge && (
          <span className="absolute right-4 top-4 rounded-full bg-slate-900/90 px-3 py-1 text-[9px] font-black uppercase tracking-wide text-white shadow-sm backdrop-blur">
            {product.badge}
          </span>
        )}
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-blue-600">
            {product.category === 'ebook' ? <BookOpen size={11} /> : <Gamepad2 size={11} />}
            {product.category === 'ebook' ? 'Ebook' : 'Game'}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-500">
            {product.level}
          </span>
          <span className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-slate-500">
            <Star size={13} className="fill-amber-400 text-amber-400" />
            {product.rating}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-blue-600">
          {product.title}
        </h3>
        <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-500">
          {product.description}
        </p>

        <ul className="mt-4 space-y-1.5">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Check size={13} className="shrink-0 text-blue-500" strokeWidth={3} />
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-slate-400">
              <Users size={11} />
              {product.learners} learners
            </p>
            <p className="text-lg font-black text-slate-900">{product.price}</p>
          </div>
          <Link href={product.href}>
            <Button variant="dark" size="sm" className="rounded">
              {product.category === 'game' ? 'Play Free' : 'Get Ebook'}
              <ArrowRight size={14} />
            </Button>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ProductCatalog() {
  const [filter, setFilter] = useState<FilterKey>('all');

  const products = useMemo(
    () => (filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="catalog" className="scroll-mt-24 bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full border border-blue-100 bg-blue-50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-500">
              Product Catalog
            </span>
            <h2 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Pick your way to practice
            </h2>
            <p className="mt-4 text-base font-medium text-slate-500">
              Structured ebooks for deep learning, quick games for daily streaks.
              Both are included with your Elobright account.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="inline-flex w-full gap-1 rounded border border-slate-100 bg-slate-50 p-1.5 sm:w-auto">
            {FILTERS.map((tab) => {
              const count =
                tab.key === 'all'
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === tab.key).length;
              const active = filter === tab.key;

              return (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  className={`flex flex-1 items-center justify-center gap-2 rounded px-4 py-2.5 text-sm font-bold transition-all sm:flex-none ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200/70'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-black ${
                      active ? 'bg-blue-100 text-blue-600' : 'bg-slate-200/70 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
