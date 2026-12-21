'use client';

import React, { useState } from 'react';
import { projectsData } from '@/data/projects';

const flagshipProjects = projectsData.filter((p) => p.featured);

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentProject = flagshipProjects[activeIndex] || projectsData[0];

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
      aria-label="Pengenalan NARA Dev Digital Product Studio"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Editorial Headline & Direct Value Proposition */}
          <div className="lg:col-span-6 space-y-6 reveal">
            <p className="text-sm font-semibold text-[var(--accent)]">
              Studio Produk Digital, Surabaya
            </p>

            <h1 className="text-[clamp(2.15rem,4.4vw,3.65rem)] font-extrabold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.12]">
              Website dan sistem kerja yang rapi, dibangun untuk bisnis Anda.
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-[1.65] max-w-xl">
              NARA Dev membantu pelaku UMKM, usaha jasa, dan organisasi merapikan pencatatan manual,
              memperkuat profil usaha online, hingga membangun aplikasi web dan mobile yang siap dipakai tim setiap hari.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-2">
              <a
                href="#contact"
                className="btn-interactive min-h-[48px] inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm sm:text-base font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)]"
              >
                Konsultasi Kebutuhan Bisnis
              </a>

              <a
                href="#projects"
                className="btn-interactive min-h-[48px] inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm sm:text-base font-semibold bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)]"
              >
                Lihat Proyek Nyata
              </a>
            </div>

            {/* Grounded studio commitment list (no invented claims, no icon slop) */}
            <dl className="pt-6 mt-6 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <dt className="font-bold text-[var(--text-primary)]">Berbasis di Surabaya</dt>
                <dd className="text-[var(--text-muted)] text-xs mt-0.5">
                  Komunikasi langsung dengan tim pengembang
                </dd>
              </div>
              <div>
                <dt className="font-bold text-[var(--text-primary)]">Sesuai Alur Usaha</dt>
                <dd className="text-[var(--text-muted)] text-xs mt-0.5">
                  Fitur dirancang dari proses kerja sebenarnya
                </dd>
              </div>
              <div>
                <dt className="font-bold text-[var(--text-primary)]">Siap Jangka Panjang</dt>
                <dd className="text-[var(--text-muted)] text-xs mt-0.5">
                  Dukungan pemeliharaan setelah sistem berjalan
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Interactive Real Project Showcase (Evidence Over Fake Mockups) */}
          <div className="lg:col-span-6 reveal-scale reveal-delay-100">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden shadow-sm">
              {/* Project Switcher Tabs */}
              <div
                className="px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] flex flex-wrap items-center justify-between gap-2"
                role="tablist"
                aria-label="Pratinjau proyek unggulan NARA Dev"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  {flagshipProjects.map((project, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`hero-panel-${project.id}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`min-h-[40px] px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]'
                        }`}
                      >
                        0{idx + 1} {project.title}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs font-medium text-[var(--text-muted)] hidden sm:inline">
                  Karya nyata NARA Dev
                </span>
              </div>

              {/* Active Project Screenshot & Context */}
              <div
                key={currentProject.id}
                id={`hero-panel-${currentProject.id}`}
                role="tabpanel"
                className="panel-enter"
              >
                <div className="bg-[var(--bg-surface-elevated)] border-b border-[var(--border-subtle)] p-3 sm:p-4">
                  <div className="rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] aspect-[16/10] flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={currentProject.image}
                      alt={`Tangkapan layar antarmuka nyata proyek ${currentProject.title}`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1.5 max-w-md">
                    <div className="text-xs font-semibold text-[var(--accent)]">
                      {currentProject.category}
                    </div>
                    <h2 className="text-lg font-bold text-[var(--text-primary)]">
                      {currentProject.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-2">
                      {currentProject.shortDescription}
                    </p>
                  </div>

                  <a
                    href="#projects"
                    className="min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] inline-flex items-center justify-center shrink-0 transition-colors"
                  >
                    Baca Studi Kasus
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
