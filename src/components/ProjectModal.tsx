'use client';

import React, { useEffect } from 'react';
import { Project } from '@/types';
import { X } from 'lucide-react';
import DeviceMockup from './DeviceMockup';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        className="fixed inset-0 bg-black/65"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl z-10 flex flex-col my-auto panel-enter">
        {/* Top Bar */}
        <div className="sticky top-0 z-20 px-5 sm:px-6 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-between gap-4">
          <div className="text-xs font-semibold text-[var(--accent)] truncate">
            {project.category}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup studi kasus"
            className="min-w-[44px] min-h-[44px] rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-8 space-y-8">
          <div className="space-y-2">
            <h2
              id="modal-title"
              className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-[-0.02em]"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          <DeviceMockup project={project} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] space-y-1.5">
              <div className="text-xs font-bold text-[var(--text-primary)]">
                Masalah Bisnis
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="p-5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-subtle)] space-y-1.5">
              <div className="text-xs font-bold text-[var(--accent)]">
                Solusi yang Dibangun
              </div>
              <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {project.testimonial && (
            <figure className="p-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] space-y-2.5">
              <blockquote className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                &ldquo;{project.testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="text-xs text-[var(--text-secondary)] font-semibold">
                {project.testimonial.clientName}, {project.testimonial.clientRole}
              </figcaption>
            </figure>
          )}

          <div>
            <h3 className="text-base font-bold text-[var(--text-primary)] mb-4">
              Fitur Utama Sistem
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.keyFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                >
                  <h4 className="text-sm font-bold text-[var(--text-primary)]">
                    {feature.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[var(--border-subtle)]">
            <h3 className="text-sm font-bold text-[var(--text-primary)] mb-3">
              Teknologi yang Digunakan
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md text-xs font-semibold bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="px-5 sm:px-6 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs sm:text-sm text-[var(--text-secondary)]">
            Tertarik membangun sistem serupa untuk bisnis Anda?
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] px-4 py-2 text-sm font-semibold rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] transition-colors cursor-pointer"
            >
              Tutup
            </button>
            <a
              href="#contact"
              onClick={onClose}
              className="min-h-[44px] px-5 py-2 text-sm font-semibold rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] inline-flex items-center justify-center transition-colors"
            >
              Konsultasi Proyek Ini
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
