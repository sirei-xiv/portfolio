export type Locale = "fr" | "en";

export type LocalizedText = Record<Locale, string>;

export type LocalizedList = Record<Locale, string[]>;

export type TechLabel = string | LocalizedText;

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    projects: string;
    skills: string;
    education: string;
    contact: string;
    downloadCv: string;
    openMenu: string;
    closeMenu: string;
    switchThemeToLight: string;
    switchThemeToDark: string;
    switchLanguage: string;
  };
  hero: {
    availabilityBadge: string;
    locationLabel: string;
    greeting: string;
    akaPrefix: string;
    primaryCta: string;
    secondaryCta: string;
    cvLabel: string;
    cvTooltip: string;
    focusLabel: string;
    opportunitiesLabel: string;
  };
  projects: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    viewDetails: string;
    quickPreview: string;
    openFullPage: string;
    closeModal: string;
    backToProjects: string;
    overviewHeading: string;
    architectureHeading: string;
    architectureDiagramLabel: string;
    highlightsHeading: string;
    stackHeading: string;
    contextLabel: string;
    yearLabel: string;
    domainLabel: string;
    sourceCode: string;
    liveDemo: string;
    privateRepoNote: string;
    nextProject: string;
  };
  skills: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    pillarsCountLabel: string;
    exploringLabel: string;
  };
  education: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    present: string;
    honorsLabel: string;
    institutionLabel: string;
  };
  contact: {
    sectionIndex: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    directEmailLabel: string;
    copyEmail: string;
    emailCopied: string;
    sendEmail: string;
    cvHeading: string;
    cvDescription: string;
    downloadFr: string;
    downloadEn: string;
    linksHeading: string;
    opportunitiesHeading: string;
  };
  footer: {
    builtWith: string;
    rights: string;
    backToTop: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
  };
}
