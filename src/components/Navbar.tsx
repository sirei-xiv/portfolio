"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { profile } from "@/data/profile";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";

const SECTION_IDS = ["projects", "skills", "education", "contact"] as const;
type SectionId = (typeof SECTION_IDS)[number];

export function Navbar() {
  const { locale, t, setLocale } = useLanguage();
  const { theme, mounted, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  useEffect(() => {
    if (pathname.startsWith("/projects")) {
      setActiveSection("projects");
      return;
    }

    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;

      if (window.scrollY < 160) {
        setActiveSection(null);
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60;

      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      let current: SectionId | null = null;
      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  const navLinks: Array<{
    id: SectionId;
    href: string;
    label: string;
    index: string;
  }> = [
    { id: "projects", href: "/#projects", label: t.nav.projects, index: "01" },
    { id: "skills", href: "/#skills", label: t.nav.skills, index: "02" },
    { id: "education", href: "/#education", label: t.nav.education, index: "03" },
    { id: "contact", href: "/#contact", label: t.nav.contact, index: "04" },
  ];

  const cvHref = profile.cv[locale];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200/80 bg-zinc-50/85 backdrop-blur-md transition-colors dark:border-zinc-800/80 dark:bg-zinc-950/85">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-zinc-900 dark:text-zinc-100"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-300 bg-white font-mono text-xs font-semibold text-zinc-900 transition-colors group-hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:group-hover:border-zinc-400">
            {profile.monogram}
          </span>
          <span className="font-semibold tracking-tight">{profile.fullName}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`group flex items-center gap-1.5 text-sm transition-colors ${
                  isActive
                    ? "font-medium text-zinc-950 dark:text-zinc-50"
                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                <span
                  className={`font-mono text-[11px] transition-colors ${
                    isActive
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-zinc-400 group-hover:text-emerald-600 dark:text-zinc-600 dark:group-hover:text-emerald-400"
                  }`}
                >
                  {link.index}
                </span>
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label={t.nav.switchLanguage}
            className="flex items-center rounded-md border border-zinc-200 bg-white p-0.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => setLocale("fr")}
              aria-pressed={locale === "fr"}
              className={`rounded px-2 py-1 transition-colors ${
                locale === "fr"
                  ? "bg-zinc-900 font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`rounded px-2 py-1 transition-colors ${
                locale === "en"
                  ? "bg-zinc-900 font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? t.nav.switchThemeToLight
                : t.nav.switchThemeToDark
            }
            className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )
            ) : (
              <span className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          {/* Compact CV Button (Desktop) */}
          <a
            href={cvHref}
            download
            title={t.hero.cvTooltip}
            className="hidden h-8 items-center gap-1.5 rounded-md border border-zinc-900 bg-zinc-900 px-3 font-mono text-xs font-medium text-white transition-colors hover:bg-zinc-800 sm:inline-flex dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.downloadCv}</span>
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 transition-colors hover:text-zinc-950 md:hidden dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-zinc-200 bg-zinc-50 px-4 py-4 md:hidden dark:border-zinc-800 dark:bg-zinc-950">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-zinc-100 text-zinc-950 dark:bg-zinc-900 dark:text-zinc-50"
                      : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`font-mono text-xs ${
                      isActive
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-zinc-400 dark:text-zinc-600"
                    }`}
                  >
                    {link.index}
                  </span>
                </Link>
              );
            })}
            <a
              href={cvHref}
              download
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-md bg-zinc-900 px-3 py-2.5 font-mono text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.hero.cvLabel}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
