import type { LocalizedList, LocalizedText, TechLabel } from "@/i18n/types";

export interface SkillGroup {
  id: "fullstack" | "data-ai" | "systems-cloud";
  title: LocalizedText;
  description: LocalizedText;
  items: TechLabel[];
}

export interface EducationEntry {
  id: string;
  degree: LocalizedText;
  institution: LocalizedText;
  faculty: string;
  location: LocalizedText;
  period: LocalizedText;
  current?: boolean;
  honors?: LocalizedText;
  summary: LocalizedText;
  coursework: LocalizedList;
}

export interface SocialLink {
  id: "github" | "linkedin" | "email";
  label: string;
  handle: string;
  href: string;
  external: boolean;
}

export interface ProfileData {
  fullName: string;
  alias: string;
  monogram: string;
  motto: LocalizedText;
  location: LocalizedText;
  university: LocalizedText;
  title: LocalizedText;
  bio: LocalizedText;
  coreFocus: LocalizedList;
  opportunities: LocalizedList;
  exploring: string[];
  email: string;
  cv: Record<"fr" | "en", string>;
  socials: SocialLink[];
  skillGroups: SkillGroup[];
  education: EducationEntry[];
}

export const profile: ProfileData = {
  fullName: "Sira Dieng",
  alias: "Marouane SD",
  monogram: "SD",
  motto: {
    fr: "Discipline × Curiosité × Savoir-faire",
    en: "Discipline × Curiosity × Craftsmanship",
  },
  location: {
    fr: "Sénégal",
    en: "Senegal",
  },
  university: {
    fr: "Université Alioune Diop de Bambey (UADB)",
    en: "Alioune Diop University of Bambey (UADB)",
  },
  title: {
    fr: "Ingénieur Logiciel & Systèmes d'Information | Full-Stack, NLP & Cloud Infrastructure",
    en: "Software & Information Systems Engineer | Full-Stack, NLP & Cloud Infrastructure",
  },
  bio: {
    fr: "Étudiant en Master 1 Systèmes d'Information et major de promotion de la Licence D2A à l'UADB. J'assemble des applications full-stack propres, j'administre et durcis des systèmes Linux, et je conçois des pipelines NLP et des architectures réseau & Cloud résilientes — avec une boucle continue : construire, revoir, améliorer, partager.",
    en: "Master's student in Information Systems and valedictorian of the B.Sc. in Application Development & Administration (D2A) at UADB. I build clean full-stack applications, administer and harden Linux systems, and engineer NLP pipelines alongside resilient network & Cloud architectures — driven by a continuous loop: build, review, improve, share.",
  },
  coreFocus: {
    fr: [
      "Architecture Full-Stack & API",
      "NLP & Systèmes Académiques Intelligents",
      "Administration Linux, Réseaux & Cloud AWS",
    ],
    en: [
      "Full-Stack & API Architecture",
      "NLP & Intelligent Academic Systems",
      "Linux Administration, Networking & AWS Cloud",
    ],
  },
  opportunities: {
    fr: [
      "Ingénierie logicielle (Full-Stack / Backend / Cloud)",
      "Stages techniques, freelance & recherche appliquée",
      "Bourses internationales d'excellence",
      "Programmes open-source (GSoC, MLH Fellowship)",
    ],
    en: [
      "Software Engineering (Full-Stack / Backend / Cloud)",
      "Technical Internships, Freelance & Applied Research",
      "International Academic Scholarships",
      "Open-Source Programs (GSoC, MLH Fellowship)",
    ],
  },
  exploring: ["Go", "Angular", "Ruby"],
  email: "siradieng9305@gmail.com",
  cv: {
    fr: "/cv-sira-dieng-fr.pdf",
    en: "/cv-sira-dieng-en.pdf",
  },
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@sirei-xiv",
      href: "https://github.com/sirei-xiv",
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "Sira Dieng",
      href: "https://linkedin.com/in/sira-dieng",
      external: true,
    },
    {
      id: "email",
      label: "Email",
      handle: "siradieng9305@gmail.com",
      href: "mailto:siradieng9305@gmail.com",
      external: false,
    },
  ],
  skillGroups: [
    {
      id: "fullstack",
      title: {
        fr: "Développement Full-Stack",
        en: "Full-Stack Development",
      },
      description: {
        fr: "Conception d'API performantes, d'interfaces web modernes typées et d'applications métiers maintenables.",
        en: "Building performant APIs, strongly typed modern web interfaces, and maintainable business applications.",
      },
      items: [
        "TypeScript",
        "JavaScript",
        "React",
        "Next.js",
        "SvelteKit",
        "Python",
        "FastAPI",
        "Celery",
        "Java",
        "Spring Boot",
        "JavaFX",
        "PHP",
        "Laravel",
        "C",
        "HTML5 / CSS3",
      ],
    },
    {
      id: "data-ai",
      title: {
        fr: "Data, IA & Bases de données",
        en: "Data, AI & Databases",
      },
      description: {
        fr: "Modélisation relationnelle avancée, pipelines NLP hybrides, traitement asynchrone et stockage objet.",
        en: "Advanced relational modeling, hybrid NLP pipelines, asynchronous processing, and object storage.",
      },
      items: [
        "PostgreSQL",
        "MySQL",
        "Oracle Database 19c",
        "Redis",
        "MinIO",
        "CamemBERT",
        "spaCy",
        "TF-IDF",
        { fr: "Modélisation Merise", en: "Merise Modeling" },
        "UML",
      ],
    },
    {
      id: "systems-cloud",
      title: {
        fr: "Système, Réseaux & Cloud",
        en: "Systems, Networking & Cloud",
      },
      description: {
        fr: "Durcissement Linux, isolation de ressources, réseaux résilients, packaging système et architectures sécurisées sur AWS.",
        en: "Linux hardening, resource isolation, resilient networking, system packaging, and secure architectures on AWS.",
      },
      items: [
        "Linux (Debian / Ubuntu)",
        "Docker",
        "AWS EC2",
        "AWS VPC",
        "AWS RDS",
        "AWS IAM & KMS",
        "AWS ALB",
        "systemd",
        "cgroups v2",
        { fr: "Cisco / Réseaux", en: "Cisco / Networking" },
        "Bash",
        "Git",
      ],
    },
  ],
  education: [
    {
      id: "m1-si",
      degree: {
        fr: "Master 1 en Systèmes d'Information (SI)",
        en: "Master 1 in Information Systems (IS)",
      },
      institution: {
        fr: "Université Alioune Diop de Bambey (UADB)",
        en: "Alioune Diop University of Bambey (UADB)",
      },
      faculty: "UFR SATIC",
      location: {
        fr: "Bambey, Sénégal",
        en: "Bambey, Senegal",
      },
      period: {
        fr: "Depuis nov. 2026",
        en: "Since Nov. 2026",
      },
      current: true,
      summary: {
        fr: "Spécialisation avancée en architecture des systèmes d'information, ingénierie logicielle distribuée, sécurité des infrastructures et valorisation intelligente des données.",
        en: "Advanced specialization in information systems architecture, distributed software engineering, infrastructure security, and intelligent data processing.",
      },
      coursework: {
        fr: [
          "Architecture des SI",
          "Cloud & Sécurité Réseau",
          "Ingénierie des Données & IA",
          "Administration Avancée",
        ],
        en: [
          "Information Systems Architecture",
          "Cloud & Network Security",
          "Data Engineering & AI",
          "Advanced Systems Administration",
        ],
      },
    },
    {
      id: "l3-d2a",
      degree: {
        fr: "Licence 3 en Développement et Administration d'Applications (D2A)",
        en: "B.Sc. in Application Development & Administration (D2A)",
      },
      institution: {
        fr: "Université Alioune Diop de Bambey (UADB)",
        en: "Alioune Diop University of Bambey (UADB)",
      },
      faculty: "UFR SATIC",
      location: {
        fr: "Bambey, Sénégal",
        en: "Bambey, Senegal",
      },
      period: {
        fr: "Juillet 2026",
        en: "July 2026",
      },
      honors: {
        fr: "Major de promotion",
        en: "Valedictorian (1st in Class)",
      },
      summary: {
        fr: "Formation complète en NTIC, génie logiciel, bases de données, réseaux et systèmes Linux, conclue par un mémoire sur la détection hybride de similarité sémantique entre mémoires académiques.",
        en: "Comprehensive training in ICT, software engineering, databases, networking, and Linux systems, culminating in a thesis on hybrid semantic similarity detection across academic theses.",
      },
      coursework: {
        fr: [
          "Génie Logiciel & UML/Merise",
          "Développement Web & Java",
          "Administration Linux & Réseaux",
          "SGBD (MySQL, PostgreSQL, Oracle 19c)",
        ],
        en: [
          "Software Engineering & UML/Merise",
          "Web & Java Development",
          "Linux Administration & Networking",
          "RDBMS (MySQL, PostgreSQL, Oracle 19c)",
        ],
      },
    },
  ],
};
