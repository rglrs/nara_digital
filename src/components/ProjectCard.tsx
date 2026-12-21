'use client';

import React from 'react';
import { Project } from '@/types';
import DeviceMockup from './DeviceMockup';

interface ProjectCardProps {
  project: Project;
  onSelectProject: (project: Project) => void;
  featured?: boolean;
  reverse?: boolean;
}

export default function ProjectCard({
  project,
  onSelectProject,
  featured = false,
  reverse = false,
}: ProjectCardProps) {
  if (featured) {
    return (
      <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:p-10 transition-colors duration-200 hover:border-[var(--border-strong)] group reveal">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className={`lg:col-span-6 space-y-5 ${reverse ? 'lg:order-2' : ''}`}>
            <div className="text-xs font-semibold text-[var(--accent)]">
              {project.category}
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] tracking-[-0.02em]">
              {project.title}
            </h3>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {project.shortDescription}
            </p>

            <dl className="space-y-2.5 py-4 text-sm border-y border-[var(--border-subtle)]">
              <div>
                <dt className="inline font-bold text-[var(--text-primary)]">Tantangan: </dt>
                <dd className="inline text-[var(--text-secondary)]">{project.challenge}</dd>
              </div>
              <div>
                <dt className="inline font-bold text-[var(--text-primary)]">Solusi: </dt>
                <dd className="inline text-[var(--text-secondary)]">{project.solution}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="btn-interactive min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90"
              >
                Lihat Studi Kasus
              </button>
            </div>
          </div>

          <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
            <DeviceMockup project={project} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors duration-200 hover:border-[var(--border-strong)] group flex flex-col justify-between reveal">
      <div>
        <div className="mb-5">
          <DeviceMockup project={project} />
        </div>

        <div className="text-xs font-semibold text-[var(--accent)] mb-1">
          {project.category}
        </div>
        <h3 className="text-xl font-bold text-[var(--text-primary)] tracking-[-0.015em]">
          {project.title}
        </h3>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mt-2 line-clamp-3">
          {project.shortDescription}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-md text-xs bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="px-2 py-0.5 text-xs text-[var(--text-muted)]">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelectProject(project)}
          className="btn-interactive min-h-[44px] w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-[var(--bg-surface-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          Detail Studi Kasus
        </button>
      </div>
    </article>
  );
}
