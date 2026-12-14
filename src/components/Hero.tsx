"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";

export function Hero() {
  const { locale, t } = useLanguage();
  const cvHref = profile.cv[locale];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80"
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="bg-engineering-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_40%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
        {/* Status & Location Row */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {t.hero.availabilityBadge}
          </span>

          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {t.hero.locationLabel}
          </span>
        </div>

        {/* Name & Title */}
        <div className="max-w-3xl space-y-5">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
              {t.hero.greeting}
            </p>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl dark:text-zinc-50">
                {profile.fullName}
              </h1>
              <span className="font-mono text-sm text-zinc-500 dark:text-zinc-400">
                {t.hero.akaPrefix} {profile.alias}
              </span>
            </div>
          </div>

          <p className="text-lg font-medium leading-snug text-zinc-800 sm:text-xl dark:text-zinc-200">
            {profile.title[locale]}
          </p>

          <p className="font-mono text-xs tracking-wide text-emerald-700 dark:text-emerald-400">
            {profile.motto[locale]}
          </p>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {profile.bio[locale]}
          </p>
        </div>

        {/* Primary Actions */}
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <span>{t.hero.primaryCta}</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <a
            href={cvHref}
            download
            className="inline-flex items-center gap-2 rounded-md border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-600 dark:hover:bg-zinc-800/80"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t.hero.cvLabel}</span>
          </a>

          <Link
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <span>{t.hero.secondaryCta}</span>
          </Link>
        </div>

        {/* Minimalist Technical Metadata Strip */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-zinc-200/80 pt-8 sm:grid-cols-2 lg:grid-cols-3 dark:border-zinc-800/80">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
              {t.hero.focusLabel}
            </p>
            <ul className="mt-2.5 space-y-1.5">
              {profile.coreFocus[locale].map((focus) => (
                <li
                  key={focus}
                  className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <span
                    className="h-1 w-1 rounded-full bg-emerald-500"
                    aria-hidden="true"
                  />
                  <span>{focus}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
              {t.hero.opportunitiesLabel}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {locale === "fr"
                ? "Ingénierie logicielle, stages, bourses internationales & programmes open-source (GSoC, MLH Fellowship)."
                : "Software engineering roles, internships, international scholarships & open-source fellowships (GSoC, MLH)."}
            </p>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-500">
              {t.contact.linksHeading}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2">
              {profile.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noopener noreferrer" : undefined}
                  className="group inline-flex items-center gap-1 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-50"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:group-hover:text-zinc-100"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
