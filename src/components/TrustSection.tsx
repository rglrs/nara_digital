import React from 'react';
import { studioConfig } from '@/data/studioConfig';

export default function TrustSection() {
  return (
    <section
      className="py-14 sm:py-16 border-y border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      aria-label="Ringkasan Pengalaman Studio"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 space-y-2 reveal-slide">
            <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)]">
              Dibangun dari kebutuhan operasional nyata.
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Mulai dari website usaha lokal hingga sistem operasional percetakan, HR, dan aplikasi mobile di Play Store.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-subtle)]">
            {studioConfig.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-4 sm:py-0 sm:px-6 first:pt-0 sm:first:pl-0 last:pb-0 sm:last:pr-0 reveal reveal-delay-${(idx + 1) * 100}`}
              >
                <div className="text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] tabular-nums text-[var(--text-primary)]">
                  {metric.value}
                </div>
                <div className="text-sm font-bold text-[var(--accent)] mt-1">
                  {metric.label}
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                  {metric.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
