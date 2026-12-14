"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { ProjectModal } from "./ProjectModal";

export function ProjectsSection() {
  const { locale, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      className="scroll-mt-20 border-b border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            <span className="text-emerald-600 dark:text-emerald-400">
              {t.projects.sectionIndex}
            </span>
            <span>—</span>
            <span>{t.projects.eyebrow}</span>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            {t.projects.title}
          </h2>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-400 dark:border-zinc-800/90 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
            >
              <div>
                {/* Meta line */}
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {project.index}
                    </span>
                    <span className="rounded bg-zinc-100 px-2 py-0.5 text-[11px] text-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300">
                      {project.category[locale]}
                    </span>
                  </div>
                  <span>{project.year}</span>
                </div>

                {/* Title & Context */}
                <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight text-zinc-950 dark:text-zinc-50">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="transition-colors hover:text-emerald-700 dark:hover:text-emerald-400"
                  >
                    {project.title[locale]}
                  </Link>
                </h3>
                <p className="mt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {project.context[locale]}
                </p>

                {/* Summary */}
                <p className="mt-3.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.summary[locale]}
                </p>

                {/* Key Highlights Preview */}
                <ul className="mt-4 space-y-1.5 border-l border-zinc-200 pl-3.5 dark:border-zinc-800">
                  {project.highlights[locale].slice(0, 2).map((item) => (
                    <li
                      key={item}
                      className="text-xs leading-relaxed text-zinc-600 dark:text-zinc-400"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack & Actions */}
              <div className="mt-6 space-y-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 7).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 7 && (
                    <span className="rounded border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-400">
                      +{project.stack.length - 7}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-zinc-100 pt-4 dark:border-zinc-800/80">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.projects.quickPreview}</span>
                  </button>

                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-900 transition-colors hover:text-emerald-600 dark:text-zinc-100 dark:hover:text-emerald-400"
                  >
                    <span>{t.projects.openFullPage}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
