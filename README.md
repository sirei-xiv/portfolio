# Sira Dieng (Marouane SD) — Personal Portfolio

Minimalist, bilingual (FR / EN) software engineering and Information Systems portfolio built with **Next.js (App Router)**, **TypeScript (strict mode)**, and **Tailwind CSS**.

## Features

- **Bilingual (FR / EN)** with typed dictionaries (`src/i18n/fr.ts`, `src/i18n/en.ts`) and instant navbar switcher
- **Dark / Light Mode** with system preference detection and zero flash on initial load
- **Structured Data Layer** (`src/data/profile.ts`, `src/data/projects.ts`) for easy maintenance
- **Interactive Project Previews & Dedicated Case Study Routes** (`ProjectModal` + `/projects/[slug]`)
- **Responsive Mobile-First Layout** with self-hosted `Inter` and `JetBrains Mono` typography
- **Bilingual CV Download** pointing to `public/cv-sira-dieng-fr.pdf` and `public/cv-sira-dieng-en.pdf`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Quality Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Customization

- Replace `public/cv-sira-dieng-fr.pdf` and `public/cv-sira-dieng-en.pdf` with your final PDF resumes.
- Update your profile details or social links in `src/data/profile.ts`.
- Add or edit projects in `src/data/projects.ts`.
