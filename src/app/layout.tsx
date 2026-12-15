import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sira-dieng.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sira Dieng — Ingénieur Logiciel & Systèmes d'Information",
    template: "%s | Sira Dieng",
  },
  description:
    "Portfolio de Sira Dieng (alias Marouane SD), Ingénieur Logiciel & Systèmes d'Information spécialisé en développement Full-Stack, NLP, Linux et infrastructures Cloud.",
  keywords: [
    "Sira Dieng",
    "Marouane SD",
    "Software Engineer",
    "Information Systems",
    "UADB",
    "Full-Stack",
    "NLP",
    "AWS",
    "Linux",
    "Next.js",
    "FastAPI",
  ],
  authors: [{ name: "Sira Dieng" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    alternateLocale: ["en_US"],
    siteName: "Sira Dieng — Portfolio",
    title: "Sira Dieng — Ingénieur Logiciel & Systèmes d'Information",
    description:
      "Full-Stack, NLP, administration Linux & architectures Cloud AWS. Master 1 SI & major de promotion Licence D2A à l'UADB.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sira Dieng — Ingénieur Logiciel & Systèmes d'Information",
    description:
      "Full-Stack, NLP, administration Linux & architectures Cloud AWS.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('sira-dieng-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = (stored === 'light' || stored === 'dark') ? stored : (prefersDark ? 'dark' : 'light');
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body id="top" className="flex min-h-screen flex-col font-sans antialiased">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
