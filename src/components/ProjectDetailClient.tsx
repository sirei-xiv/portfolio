"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Github } from "lucide-react";
import { profile } from "@/data/profile";
import type { ProjectItem } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { getTechKey, resolveTechLabel } from "@/i18n";
import { SkillBadge } from "./SkillBadge";
import { ProjectArchitectureDiagram } from "./ProjectArchitectureDiagram";

interface ProjectDetailClientProps {
  project: ProjectItem;
  nextProject?: ProjectItem;
}

export function ProjectDetailClient({
  project,
  nextProject,
}: ProjectDetailClientProps) {
  const { locale, t } = useLanguage();

  useEffect(() => {
    document.title = `${project.shortTitle[locale]} | ${profile.fullName}`;
  }, [locale, project.shortTitle]);

  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      {/* Back Link */}
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 font-mono text-xs text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{t.projects.backToProjects}</span>
      </Link>

      {/* Header */}
      <header className="mt-8 border-b border-zinc-200/80 pb-8 dark:border-zinc-800/80">
        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
            {project.index}
          </span>
          <span>/</span>
          <span>{project.category[locale]}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
          {project.title[locale]}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
          {project.summary[locale]}
        </p>

        {/* Metadata Row */}
        <dl className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-zinc-200 bg-white p-5 sm:grid-cols-3 dark:border-zinc-800/90 dark:bg-zinc-900/40">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              {t.projects.contextLabel}
            </dt>
            <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {project.context[locale]}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              {t.projects.domainLabel}
            </dt>
            <dd className="mt-1 text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {project.category[locale]}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              {t.projects.yearLabel}
            </dt>
            <dd className="mt-1 font-mono text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {project.year}
            </dd>
          </div>
        </dl>
      </header>

      {/* Main Content */}
      <div className="mt-10 space-y-10">
        <section className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {t.projects.overviewHeading}
          </h2>
          <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.overview[locale]}
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {t.projects.architectureHeading}
          </h2>
          <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
            {project.architecture[locale]}
          </p>
          <div className="pt-1">
            <ProjectArchitectureDiagram slug={project.slug} />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {t.projects.highlightsHeading}
          </h2>
          <ul className="space-y-3 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800/90 dark:bg-zinc-900/40">
            {project.highlights[locale].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700 sm:text-base dark:text-zinc-300"
              >
                <CheckCircle2
                  className="mt-1 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            {t.projects.stackHeading}
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <SkillBadge
                key={getTechKey(tech)}
                label={resolveTechLabel(tech, locale)}
                variant="project-detail"
              />
            ))}
          </div>
          {project.githubUrl || project.demoUrl ? (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-4 py-2 font-mono text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/80"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{t.projects.sourceCode}</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{t.projects.liveDemo}</span>
                </a>
              )}
            </div>
          ) : (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {t.projects.privateRepoNote}
            </p>
          )}
        </section>
      </div>

      {/* Next Project Navigation */}
      {nextProject && nextProject.slug !== project.slug && (
        <div className="mt-14 border-t border-zinc-200/80 pt-8 dark:border-zinc-800/80">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-zinc-400 dark:border-zinc-800/90 dark:bg-zinc-900/40 dark:hover:border-zinc-700"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                {t.projects.nextProject} · {nextProject.index}
              </p>
              <p className="mt-1 text-base font-semibold text-zinc-950 transition-colors group-hover:text-emerald-700 dark:text-zinc-50 dark:group-hover:text-emerald-400">
                {nextProject.title[locale]}
              </p>
            </div>
            <ArrowRight
              className="h-5 w-5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-zinc-900 dark:group-hover:text-zinc-100"
              aria-hidden="true"
            />
          </Link>
        </div>
      )}
    </article>
  );
}
