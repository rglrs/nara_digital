'use client';

import React, { useState } from 'react';
import { servicesData } from '@/data/services';
import { ChevronDown } from 'lucide-react';

export default function Services() {
  const [openNumber, setOpenNumber] = useState<string>(servicesData[0].number);

  return (
    <section
      id="services"
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      aria-label="Layanan Studio NARA"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Sticky Column: Editorial Introduction */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4 reveal-slide">
          <p className="text-sm font-semibold text-[var(--accent)]">
            Layanan NARA Dev
          </p>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] leading-[1.16]">
            Dari proses manual ke sistem yang siap dipakai tim.
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.65]">
            Kami tidak memaksakan satu paket untuk semua usaha. Pilih layanan yang paling mendesak bagi tahap bisnis Anda saat ini.
          </p>
          <div className="pt-2">
            <a
              href="#contact"
              className="min-h-[44px] inline-flex items-center text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] underline underline-offset-4 transition-colors"
            >
              Tanyakan estimasi untuk usaha Anda
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Numbered Studio Index (breaks card-grid monotony) */}
        <div className="lg:col-span-8 border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)] reveal">
          {servicesData.map((service) => {
            const isOpen = openNumber === service.number;
            const panelId = `service-panel-${service.number}`;

            return (
              <div key={service.number} className="py-2">
                <button
                  type="button"
                  onClick={() => setOpenNumber(isOpen ? '' : service.number)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full min-h-[64px] py-4 text-left flex items-start sm:items-center justify-between gap-4 group cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span
                      className={`text-sm font-bold tabular-nums shrink-0 transition-colors ${
                        isOpen ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {service.number}
                    </span>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`min-w-[36px] min-h-[36px] rounded-md border border-[var(--border-subtle)] inline-flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] rotate-180'
                        : 'bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    className="pl-8 sm:pl-12 pr-2 pb-6 space-y-4 panel-enter"
                  >
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                      {service.description}
                    </p>
                    <div className="pt-2">
                      <div className="text-xs font-bold text-[var(--text-primary)] mb-2.5">
                        Yang biasanya dikerjakan:
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[var(--text-secondary)]">
                        {service.examples.map((ex) => (
                          <li
                            key={ex}
                            className="px-3.5 py-2.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
                          >
                            {ex}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
