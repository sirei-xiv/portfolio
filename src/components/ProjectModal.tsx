"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ExternalLink, Github, X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { getTechKey, resolveTechLabel } from "@/i18n";
import { SkillBadge } from "./SkillBadge";
import { ProjectArchitectureDiagram } from "./ProjectArchitectureDiagram";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { locale, t } = useLanguage();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200/80 pb-5 dark:border-zinc-800/80">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <span className="text-emerald-600 dark:text-emerald-400">
                {project.index}
              </span>
              <span>/</span>
              <span>{project.category[locale]}</span>
              <span>·</span>
              <span>{project.year}</span>
            </div>
            <h3
              id="project-modal-title"
              className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl dark:text-zinc-50"
            >
              {project.title[locale]}
            </h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              {project.context[locale]}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.projects.closeModal}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-200 text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="mt-6 space-y-6">
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {t.projects.overviewHeading}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {project.overview[locale]}
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t.projects.architectureHeading}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {project.architecture[locale]}
              </p>
            </div>
            <ProjectArchitectureDiagram slug={project.slug} compact />
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {t.projects.highlightsHeading}
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights[locale].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {t.projects.stackHeading}
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <SkillBadge
                  key={getTechKey(tech)}
                  label={resolveTechLabel(tech, locale)}
                  variant="project-modal"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 pt-5 dark:border-zinc-800/80">
          {project.githubUrl || project.demoUrl ? (
            <div className="flex flex-wrap items-center gap-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.projects.sourceCode}</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.projects.liveDemo}</span>
                </a>
              )}
            </div>
          ) : (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t.projects.privateRepoNote}
            </p>
          )}
          <Link
            href={`/projects/${project.slug}`}
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <span>{t.projects.openFullPage}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
