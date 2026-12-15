"use client";

import { useState, type ReactNode } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { profile, type SocialLink } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";

const socialIcons: Record<SocialLink["id"], ReactNode> = {
  github: <Github className="h-3.5 w-3.5" aria-hidden="true" />,
  linkedin: <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />,
  email: <Mail className="h-3.5 w-3.5" aria-hidden="true" />,
};

export function ContactSection() {
  const { locale, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            <span className="text-emerald-600 dark:text-emerald-400">
              {t.contact.sectionIndex}
            </span>
            <span>—</span>
            <span>{t.contact.eyebrow}</span>
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl dark:text-zinc-50">
            {t.contact.title}
          </h2>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Contact Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Email & Opportunities */}
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-7 dark:border-zinc-800/90 dark:bg-zinc-900/40">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t.contact.directEmailLabel}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono text-base font-medium text-zinc-950 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-emerald-500 sm:text-lg dark:text-zinc-50 dark:decoration-zinc-700"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-emerald-500"
                        aria-hidden="true"
                      />
                      <span>{t.contact.emailCopied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.contact.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{t.contact.sendEmail}</span>
                </a>
              </div>
            </div>

            <div className="border-t border-zinc-100 pt-5 dark:border-zinc-800/80">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t.contact.opportunitiesHeading}
              </p>
              <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {profile.opportunities[locale].map((opportunity) => (
                  <li
                    key={opportunity}
                    className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
                      aria-hidden="true"
                    />
                    <span>{opportunity}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: CV Downloads & Social Links */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            {/* CV Box */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800/90 dark:bg-zinc-900/40">
              <div className="flex items-center gap-2 text-zinc-950 dark:text-zinc-50">
                <FileText className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <h3 className="text-sm font-semibold tracking-tight">
                  {t.contact.cvHeading}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {t.contact.cvDescription}
              </p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={profile.cv.fr}
                  download
                  className={`inline-flex items-center justify-center gap-2 rounded-md border px-3 py-2 font-mono text-xs font-medium transition-colors ${
                    locale === "fr"
                      ? "border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                      : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-600"
                  }`}
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.contact.downloadFr}</span>
                </a>
                <a
                  href={profile.cv.en}
                  download
                  className={`inline-flex items-center justify-center gap-2 rounded-md border px-3 py-2 font-mono text-xs font-medium transition-colors ${
                    locale === "en"
                      ? "border-zinc-900 bg-zinc-900 text-white hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                      : "border-zinc-200 bg-zinc-50 text-zinc-800 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-600"
                  }`}
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.contact.downloadEn}</span>
                </a>
              </div>
            </div>

            {/* Social Links Box */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800/90 dark:bg-zinc-900/40">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                {t.contact.linksHeading}
              </p>
              <ul className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800/80">
                {profile.socials.map((social) => (
                  <li key={social.id} className="py-2.5 first:pt-0 last:pb-0">
                    <a
                      href={social.href}
                      target={social.external ? "_blank" : undefined}
                      rel={social.external ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between text-sm transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5 font-medium text-zinc-900 dark:text-zinc-100">
                        <span className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 text-zinc-500 transition-colors group-hover:border-zinc-300 group-hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:group-hover:border-zinc-700 dark:group-hover:text-zinc-100">
                          {socialIcons[social.id]}
                        </span>
                        <span>{social.label}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-zinc-500 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-zinc-100">
                        <span>{social.handle}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
