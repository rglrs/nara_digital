'use client';

import React, { useState } from 'react';
import { testimonialsData } from '@/data/testimonials';

export default function Testimonials() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = testimonialsData[selectedIndex] || testimonialsData[0];

  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      aria-label="Testimoni Klien NARA Dev"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 sm:mb-16 reveal">
          <p className="text-sm font-semibold text-[var(--accent)] mb-2">
            Ulasan Klien Nyata
          </p>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] leading-[1.16]">
            Dampak langsung di operasional harian mereka.
          </h2>
        </div>

        {/* Editorial Spotlight Layout: Featured Quote Left + Client Index Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start reveal">
          <figure
            key={current.clientName}
            className="lg:col-span-7 p-6 sm:p-10 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] space-y-6 panel-enter"
          >
            <div className="text-xs font-semibold text-[var(--accent)]">
              {current.projectTitle}
            </div>

            <blockquote className="text-lg sm:text-2xl font-semibold text-[var(--text-primary)] leading-[1.5] tracking-[-0.01em]">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <figcaption className="pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-4">
              <div>
                <div className="text-base font-bold text-[var(--text-primary)]">
                  {current.clientName}
                </div>
                <div className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  {current.clientRole}
                </div>
              </div>
              <span className="text-xs font-bold tabular-nums text-[var(--text-muted)]">
                0{selectedIndex + 1} / 0{testimonialsData.length}
              </span>
            </figcaption>
          </figure>

          {/* Interactive Client Selector */}
          <div
            className="lg:col-span-5 border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]"
            role="tablist"
            aria-label="Pilih ulasan klien"
          >
            {testimonialsData.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.clientName}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndex(idx)}
                  className={`w-full min-h-[64px] py-4 px-4 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--accent-subtle)] text-[var(--text-primary)]'
                      : 'hover:bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)]'
                  }`}
                >
                  <div>
                    <div className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                      {item.clientName}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                      {item.projectTitle}
                    </div>
                  </div>
                  <span
                    className={`text-xs font-bold tabular-nums shrink-0 ${
                      isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
