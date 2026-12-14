"use client";

import type { ReactNode } from "react";
import { Code2, Database, Server } from "lucide-react";
import { profile, type SkillGroup } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";

const pillarIcons: Record<SkillGroup["id"], ReactNode> = {
  fullstack: <Code2 className="h-4 w-4" aria-hidden="true" />,
  "data-ai": <Database className="h-4 w-4" aria-hidden="true" />,
  "systems-cloud": <Server className="h-4 w-4" aria-hidden="true" />,
};

export function SkillsSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-zinc-200/80 py-20 sm:py-24 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            <span className="text-emerald-600 dark:text-emerald-400">
              {t.skills.sectionIndex}
            </span>
            <span>—</span>
            <span>{t.skills.eyebrow}</span>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            {t.skills.title}
          </h2>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t.skills.subtitle}
          </p>
        </div>

        {/* 3-Column Technical Pillars */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {profile.skillGroups.map((group) => (
            <div
              key={group.id}
              className="flex flex-col rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800/90 dark:bg-zinc-900/40"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
                  {pillarIcons[group.id]}
                </div>
                <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {group.items.length} {t.skills.pillarsCountLabel}
                </span>
              </div>

              <h3 className="mt-5 text-base font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {group.title[locale]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {group.description[locale]}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-800 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-200 dark:hover:border-zinc-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Continuous Learning Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/70 px-5 py-3.5 dark:border-zinc-800 dark:bg-zinc-900/20">
          <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {t.skills.exploringLabel}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {profile.exploring.map((item) => (
              <span
                key={item}
                className="rounded border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
