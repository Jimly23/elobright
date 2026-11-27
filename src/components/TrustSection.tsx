import React from 'react';
import Image from 'next/image';

const partners = [
  {
    name: 'Universitas Amikom Yogyakarta',
    logo: '/client/amikom.png',
  },
  {
    name: 'UIN Prof. K.H. Saifuddin Zuhri Purwokerto',
    logo: '/client/uin.jpg',
  },
  {
    name: 'Universitas Muhammadiyah Purwokerto',
    logo: '/client/ump.png',
  },
  {
    name: 'Universitas Jenderal Soedirman',
    logo: '/client/unsoed.jpg',
  },
  {
    name: 'Universitas Wijaya Kusuma Purwokerto',
    logo: '/client/unwiku.png',
  },
];

function BrandRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="trust-marquee-group" aria-hidden={hidden || undefined}>
      {partners.map((partner) => (
        <div
          key={partner.name}
          title={partner.name}
          className="group flex h-24 w-56 shrink-0 items-center justify-center rounded border border-slate-200/80 bg-white px-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_14px_36px_rgba(37,99,235,0.10)]"
        >
          <Image
            src={partner.logo}
            alt={partner.name}
            width={180}
            height={80}
            className="h-14 w-auto max-w-[150px] object-contain grayscale opacity-60 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
          />
        </div>
      ))}
    </div>
  );
}

export default function TrustSection() {
  return (
    <section className="overflow-hidden bg-white py-20">
      <div className="mx-auto mb-10 max-w-5xl px-4">
        <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.22em] text-blue-600">
          Our trusted partners
        </p>
        <h2 className="text-center text-xl font-medium text-slate-800 md:text-2xl">
          Trusted by leading universities and enterprises
        </h2>
      </div>

      <div className="trust-marquee relative" aria-label="Trusted partners">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />
        <div className="trust-marquee-track">
          <BrandRow />
          <BrandRow hidden />
        </div>
      </div>
    </section>
  );
}
