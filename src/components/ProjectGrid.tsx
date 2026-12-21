'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { projectsData } from '@/data/projects';
import { Project } from '@/types';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

const industryDemos = [
  {
    href: '/demo/kontraktor-interior',
    industry: 'Konstruksi & Interior',
    title: 'Kontraktor Bangun & Renovasi',
    highlight: 'Kalkulator estimasi RAB per m² dan reservasi survey lokasi',
  },
  {
    href: '/demo/katering-pernikahan',
    industry: 'Wedding & Event',
    title: 'Katering Pernikahan',
    highlight: 'Simulasi porsi tamu, katalog gubukan, dan booking food tasting',
  },
  {
    href: '/demo/klinik-gigi',
    industry: 'Kesehatan',
    title: 'Klinik Dokter Gigi',
    highlight: 'Simulasi estimasi perawatan, jadwal dokter, dan antrean online',
  },
  {
    href: '/demo/auto-detailing',
    industry: 'Otomotif',
    title: 'Auto Detailing & Ceramic Coating',
    highlight: 'Pilihan paket berdasarkan ukuran mobil dan booking slot workshop',
  },
  {
    href: '/demo/ikan-bakar-malioboro',
    industry: 'Kuliner & Restoran',
    title: 'Restoran Ikan Bakar',
    highlight: 'Menu digital interaktif, keranjang pesan WA, dan reservasi meja',
  },
];

export default function ProjectGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'Semua Proyek' },
    { id: 'business-system', label: 'Sistem Bisnis & ERP' },
    { id: 'web-app', label: 'Aplikasi Web' },
    { id: 'mobile-app', label: 'Aplikasi Mobile' },
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? projectsData
      : projectsData.filter((p) => p.type === selectedCategory);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const secondaryProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      aria-label="Proyek Pilihan dan Pratinjau Industri NARA"
    >
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 reveal">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[var(--accent)] mb-2">
            Portofolio Nyata
          </p>
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-[-0.025em] text-[var(--text-primary)] leading-[1.16]">
            Proyek yang dibangun untuk menyelesaikan masalah operasional.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
            Setiap sistem dirancang berdasarkan alur kerja klien sebenarnya, bukan potongan template.
          </p>
        </div>

        {/* Category Filter */}
        <div
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] self-start lg:self-auto"
          role="group"
          aria-label="Filter kategori proyek"
        >
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty State (R-27) */}
      {filteredProjects.length === 0 ? (
        <div className="p-10 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-center space-y-3">
          <p className="text-base font-bold text-[var(--text-primary)]">
            Belum ada proyek di kategori ini.
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            Pilih kategori lain atau tampilkan semua proyek untuk melihat karya NARA Dev.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className="min-h-[44px] px-5 py-2 rounded-lg text-sm font-semibold bg-[var(--accent)] text-[var(--accent-contrast)] cursor-pointer"
          >
            Tampilkan Semua Proyek
          </button>
        </div>
      ) : (
        <div key={selectedCategory} className="panel-enter">
          {/* Featured Projects (Alternating Editorial Rows) */}
          {featuredProjects.length > 0 && (
            <div className="space-y-8 mb-14">
              <h3 className="text-sm font-bold text-[var(--text-muted)]">
                Proyek Unggulan Utama
              </h3>
              <div className="space-y-8">
                {featuredProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    featured={true}
                    reverse={idx % 2 === 1}
                    onSelectProject={(p) => setActiveModalProject(p)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Secondary Projects Grid */}
          {secondaryProjects.length > 0 && (
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-[var(--text-muted)] pt-2">
                Proyek dan Platform Lainnya
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {secondaryProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    featured={false}
                    onSelectProject={(p) => setActiveModalProject(p)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Live Industry Demos Directory */}
      <div className="mt-20 pt-14 border-t border-[var(--border-subtle)] reveal">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[var(--accent)] mb-1.5">
              Pratinjau Interaktif untuk UMKM
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[var(--text-primary)]">
              Coba langsung contoh website lintas industri.
            </h3>
            <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">
              Setiap pratinjau dapat diuji langsung di HP maupun laptop: mulai dari kalkulator biaya, menu digital, hingga formulir pesan ke WhatsApp.
            </p>
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)]">
          {industryDemos.map((demo, idx) => (
            <Link
              key={demo.href}
              href={demo.href}
              className="py-4 sm:py-5 px-2 -mx-2 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[var(--bg-surface)] transition-colors group"
            >
              <div className="flex items-baseline gap-4 sm:gap-6">
                <span className="text-xs font-bold tabular-nums text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors">
                  0{idx + 1}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                      {demo.title}
                    </span>
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      ({demo.industry})
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-0.5">
                    {demo.highlight}
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-[var(--accent)] pl-8 sm:pl-0 shrink-0 underline underline-offset-4">
                Buka Pratinjau
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
