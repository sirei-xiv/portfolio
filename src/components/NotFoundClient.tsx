"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";

export function NotFoundClient() {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = `${t.notFound.title} | ${profile.fullName}`;
  }, [t.notFound.title]);

  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-start justify-center px-4 py-20 sm:px-6">
      <p className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">
        {t.notFound.code}
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50">
        {t.notFound.title}
      </h1>
      <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">
        {t.notFound.description}
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{t.notFound.backHome}</span>
      </Link>
    </section>
  );
}
