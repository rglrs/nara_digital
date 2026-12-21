'use client';

import React, { useState } from 'react';
import { Project } from '@/types';

interface DeviceMockupProps {
  project: Project;
  className?: string;
}

export default function DeviceMockup({ project, className = '' }: DeviceMockupProps) {
  const [imageError, setImageError] = useState(false);

  if (!imageError && project.image) {
    return (
      <div
        className={`rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] overflow-hidden ${className}`}
      >
        <div className="px-3.5 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-between text-xs text-[var(--text-muted)]">
          <span className="font-semibold text-[var(--text-primary)] truncate">{project.title}</span>
          <span className="truncate ml-2">{project.technologies[0]}</span>
        </div>

        <div className="relative w-full bg-[var(--bg-surface-elevated)] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={`Tangkapan layar antarmuka proyek ${project.title}`}
            onError={() => setImageError(true)}
            className="w-full h-auto block object-contain transition-transform duration-300 group-hover:scale-[1.015]"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] p-6 flex flex-col justify-between min-h-[220px] ${className}`}
    >
      <div className="space-y-2">
        <div className="text-xs font-semibold text-[var(--accent)]">{project.category}</div>
        <h4 className="text-lg font-bold text-[var(--text-primary)]">{project.title}</h4>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          Pratinjau gambar tidak dapat dimuat. Klik studi kasus untuk melihat rincian fitur dan arsitektur sistem.
        </p>
      </div>
      <div className="pt-4 mt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
