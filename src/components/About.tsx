import React from 'react';
import { studioConfig } from '@/data/studioConfig';

export default function About() {
  return (
    <section
      id="about"
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      aria-label="Tentang NARA Dev Digital Product Studio"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-6 space-y-5 reveal-slide">
          <p className="text-sm font-semibold text-[var(--accent)]">
            Tentang NARA Dev
          </p>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] leading-[1.16]">
            Tim kecil dari Surabaya yang mengerjakan setiap proyek secara langsung.
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7]">
            <p>
              NARA Dev adalah studio produk digital yang fokus membantu UMKM, bisnis jasa, dan lembaga membangun website yang meyakinkan serta sistem kerja yang tertata.
            </p>
            <p>
              Karena dikerjakan langsung oleh tim inti tanpa lapisan perantara, diskusi kebutuhan menjadi lebih cepat, keputusan teknis lebih jernih, dan hasil akhirnya benar-benar sesuai konteks usaha Anda.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4 reveal reveal-delay-100">
          <div className="text-sm font-bold text-[var(--text-primary)]">
            Tim Inti Pengembang
          </div>

          <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {studioConfig.founders.map((founder) => (
              <div key={founder.name} className="py-6 flex items-start gap-4 sm:gap-5">
                <div
                  className="w-12 h-12 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] font-extrabold text-sm flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  {founder.initials}
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      {founder.name}
                    </h3>
                    <span className="text-xs font-semibold text-[var(--accent)]">
                      {founder.role}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {founder.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
