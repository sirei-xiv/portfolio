"use client";

import { Award, GraduationCap } from "lucide-react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";

export function EducationSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="education"
      className="scroll-mt-20 border-b border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            <span className="text-emerald-600 dark:text-emerald-400">
              {t.education.sectionIndex}
            </span>
            <span>—</span>
            <span>{t.education.eyebrow}</span>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            {t.education.title}
          </h2>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t.education.subtitle}
          </p>
        </div>

        {/* Clean Vertical Timeline */}
        <div className="mt-12 space-y-6 border-l border-zinc-200 pl-6 sm:pl-8 dark:border-zinc-800">
          {profile.education.map((entry) => (
            <article
              key={entry.id}
              className="relative rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800/90 dark:bg-zinc-900/40"
            >
              {/* Timeline Marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] top-7 h-3 w-3 rounded-full border-2 border-zinc-50 sm:-left-[39px] dark:border-zinc-950 ${
                  entry.current
                    ? "bg-emerald-500"
                    : "bg-zinc-400 dark:bg-zinc-600"
                }`}
              />

              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    <span>{entry.period[locale]}</span>
                    {entry.current && (
                      <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                        {t.education.present}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {entry.degree[locale]}
                  </h3>
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                    <GraduationCap
                      className="h-4 w-4 text-zinc-400 dark:text-zinc-500"
                      aria-hidden="true"
                    />
                    <span className="font-medium text-zinc-800 dark:text-zinc-200">
                      {entry.faculty}
                    </span>
                    <span>—</span>
                    <span>{entry.institution[locale]}</span>
                  </p>
                </div>

                {entry.honors && (
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-medium text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{entry.honors[locale]}</span>
                  </span>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {entry.summary[locale]}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {entry.coursework[locale].map((course) => (
                  <span
                    key={course}
                    className="rounded border border-zinc-200/90 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
