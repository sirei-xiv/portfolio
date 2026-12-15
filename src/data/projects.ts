import type { LocalizedList, LocalizedText, TechLabel } from "@/i18n/types";

export type ProjectCategoryKey = "nlp-fullstack" | "cloud-aws" | "linux-systems" | "business-apps";

export interface ProjectItem {
  slug: string;
  index: string;
  year: string;
  categoryKey: ProjectCategoryKey;
  category: LocalizedText;
  context: LocalizedText;
  title: LocalizedText;
  shortTitle: LocalizedText;
  summary: LocalizedText;
  overview: LocalizedText;
  architecture: LocalizedText;
  highlights: LocalizedList;
  stack: TechLabel[];
  githubUrl?: string;
  demoUrl?: string;
}

export const projects: ProjectItem[] = [
  {
    slug: "plateforme-depots-academiques-nlp",
    index: "01",
    year: "2026",
    categoryKey: "nlp-fullstack",
    category: {
      fr: "Full-Stack & NLP",
      en: "Full-Stack & NLP",
    },
    context: {
      fr: "Projet de mémoire L3 D2A — UADB",
      en: "B.Sc. Capstone Thesis (L3 D2A) — UADB",
    },
    title: {
      fr: "Plateforme intelligente de gestion des dépôts académiques",
      en: "Intelligent Academic Repository & Similarity Detection Platform",
    },
    shortTitle: {
      fr: "Dépôts Académiques & NLP",
      en: "Academic Repository & NLP",
    },
    summary: {
      fr: "Application web de dépôt, validation multi-rôles et détection automatique de similarité sémantique entre mémoires académiques.",
      en: "Web platform for thesis submission, multi-role academic validation, and automated semantic similarity detection across manuscripts.",
    },
    overview: {
      fr: "Conçue dans le cadre de mon mémoire de Licence à l'UADB, cette plateforme centralise le cycle de vie complet des mémoires universitaires : soumission par les étudiants, circuit de validation par les encadreurs et la scolarité, archivage pérenne et analyse automatisée de proximité thématique et textuelle afin d'aider à prévenir les doublons et le plagiat.",
      en: "Designed as my undergraduate capstone thesis at UADB, this platform streamlines the complete lifecycle of university theses: student submission, multi-role review workflows for advisors and administration, durable archiving, and automated textual and semantic similarity analysis to assist reviewers in spotting overlaps and plagiarism.",
    },
    architecture: {
      fr: "L'architecture découple strictement l'API FastAPI et le frontend React/TypeScript des traitements lourds d'extraction et d'inférence NLP. Les documents PDF sont stockés dans un bucket S3-compatible MinIO tandis que les tâches d'indexation sont orchestrées de manière asynchrone par Celery et Redis. Le moteur d'analyse combine un filtrage lexical (TF-IDF + prétraitement spaCy) avec des embeddings contextuels français produits par CamemBERT, l'ensemble étant conteneurisé sous Docker.",
      en: "The architecture cleanly decouples the FastAPI backend and React/TypeScript frontend from compute-intensive document parsing and NLP inference. Uploaded documents are persisted in S3-compatible MinIO object storage while Celery workers backed by Redis execute asynchronous analysis jobs. The hybrid scoring pipeline pairs lexical matching (TF-IDF + spaCy preprocessing) with French contextual embeddings from CamemBERT, all containerized with Docker.",
    },
    highlights: {
      fr: [
        "Traitement asynchrone et non bloquant des documents volumineux via Celery et Redis.",
        "Stockage objet S3-compatible sécurisé avec MinIO et persistance relationnelle MySQL.",
        "Pipeline NLP hybride combinant similarité lexicale (TF-IDF, spaCy) et sémantique (CamemBERT).",
        "Workflow de validation multi-rôles (étudiant, encadreur, jury/administrateur) entièrement conteneurisé sous Docker.",
      ],
      en: [
        "Non-blocking asynchronous document ingestion and analysis orchestrated with Celery and Redis.",
        "S3-compatible object storage powered by MinIO alongside structured MySQL persistence.",
        "Hybrid NLP pipeline combining lexical similarity (TF-IDF, spaCy) with semantic embeddings (CamemBERT).",
        "Role-based academic approval workflow (student, advisor, administrator) fully containerized with Docker.",
      ],
    },
    stack: [
      "FastAPI",
      "React",
      "TypeScript",
      "MySQL",
      "Redis",
      "Celery",
      "MinIO",
      "Docker",
      "TF-IDF",
      "spaCy",
      "CamemBERT",
    ],
  },
  {
    slug: "octaforce-architecture-cloud-aws",
    index: "02",
    year: "2026",
    categoryKey: "cloud-aws",
    category: {
      fr: "Cloud & Sécurité AWS",
      en: "AWS Cloud & Security",
    },
    context: {
      fr: "Ingénierie d'infrastructure Cloud",
      en: "Cloud Infrastructure Engineering",
    },
    title: {
      fr: "OctaForce — Architecture Cloud Sécurisée sur AWS",
      en: "OctaForce — Secure Cloud Architecture on AWS",
    },
    shortTitle: {
      fr: "OctaForce AWS",
      en: "OctaForce AWS",
    },
    summary: {
      fr: "Infrastructure cloud haute disponibilité conçue pour héberger une plateforme de gestion scolaire avec isolation réseau stricte.",
      en: "High-availability AWS cloud infrastructure engineered to host a school management platform with strict network isolation.",
    },
    overview: {
      fr: "OctaForce répond aux exigences de sécurité, de disponibilité et de maîtrise des coûts d'une plateforme SaaS de gestion scolaire. L'objectif était de bâtir une topologie réseau cloisonnée en plusieurs couches (publique, applicative privée et base de données isolée) protégeant les données sensibles des établissements et des élèves.",
      en: "OctaForce addresses the security, availability, and cost-efficiency requirements of a school management platform. The goal was to build a strictly segmented multi-tier network topology (public ingress, private compute, and isolated database tier) safeguarding sensitive student and institutional records.",
    },
    architecture: {
      fr: "Un VPC personnalisé segmente les ressources en sous-réseaux publics et privés sur plusieurs zones de disponibilité. Le trafic entrant transite exclusivement par un Application Load Balancer (ALB) vers les instances EC2 privées, tandis que l'accès sortant sécurisé repose sur une instance NAT configurée sur mesure avec iptables. Les flux internes sont filtrés par des Security Groups chaînés selon le principe du moindre privilège (IAM), et les bases Amazon RDS sont chiffrées au repos via AWS KMS.",
      en: "A custom VPC partitions workloads across public and private subnets spanning availability zones. Inbound traffic terminates exclusively at an Application Load Balancer (ALB) forwarding to private EC2 instances, while outbound internet egress is handled through a custom iptables-based NAT instance. East-west traffic is restricted via chained Security Groups following least-privilege IAM policies, with Amazon RDS instances encrypted at rest using AWS KMS.",
    },
    highlights: {
      fr: [
        "Isolation réseau stricte par segmentation VPC (sous-réseaux publics, privés applicatifs et données).",
        "Routage NAT personnalisé configuré via iptables sur instance dédiée pour optimiser les coûts cloud.",
        "Haute disponibilité et répartition de charge via ALB avec chaînage strict des Security Groups.",
        "Chiffrement des données au repos sur Amazon RDS avec AWS KMS et gouvernance des accès IAM.",
      ],
      en: [
        "Strict network isolation through multi-tier VPC segmentation (public, private app, and database subnets).",
        "Custom iptables NAT instance routing engineered for full packet control and cloud cost efficiency.",
        "High availability and traffic distribution via Application Load Balancer with chained Security Groups.",
        "Encryption at rest for Amazon RDS powered by AWS KMS paired with least-privilege IAM policies.",
      ],
    },
    stack: [
      "AWS VPC",
      { fr: "Subnets Publics/Privés", en: "Public/Private Subnets" },
      "EC2",
      "iptables NAT Instance",
      "ALB",
      "Security Groups",
      "RDS",
      "KMS",
      "IAM",
    ],
  },
  {
    slug: "planotheque-linux-packaging-debian",
    index: "03",
    year: "2026",
    categoryKey: "linux-systems",
    category: {
      fr: "Systèmes Linux & DevOps",
      en: "Linux Systems & DevOps",
    },
    context: {
      fr: "Administration Système & Industrialisation",
      en: "Systems Administration & Release Engineering",
    },
    title: {
      fr: "Planothèque — Administration Système Linux & Packaging Debian",
      en: "Planothèque — Linux Systems Administration & Debian Packaging",
    },
    shortTitle: {
      fr: "Planothèque Linux & APT",
      en: "Planothèque Linux & APT",
    },
    summary: {
      fr: "Déploiement industriel d'une application sous Linux avec isolation des ressources et distribution via dépôt privé signé.",
      en: "Production-grade Linux deployment featuring systemd hardening, cgroups v2 resource isolation, and a GPG-signed private APT repository.",
    },
    overview: {
      fr: "Ce projet industrialise le cycle complet de déploiement, d'exécution sécurisée et de mise à jour de l'application Planothèque sur des serveurs Debian/Ubuntu, sans dépendre de déploiements manuels fragiles. L'accent a été mis sur la reproductibilité système, la maîtrise fine des ressources matérielles et l'intégrité cryptographique des paquets livrés.",
      en: "This project industrializes the end-to-end deployment, hardened runtime execution, and update delivery of the Planothèque application on Debian/Ubuntu hosts without fragile manual steps. Emphasis was placed on system reproducibility, granular resource quotas, and cryptographic package integrity.",
    },
    architecture: {
      fr: "L'application est empaquetée au format natif Debian (.deb) avec scripts de cycle de vie propres et publiée dans un dépôt APT privé géré par reprepro et signé via GPG. En exécution, des unités systemd durcies appliquent des restrictions de privilèges et des quotas CPU/RAM via cgroups v2, validés par des scripts de benchmarking Bash reproductibles.",
      en: "The application is packaged as native Debian (.deb) artifacts with clean maintainer scripts and published to a private APT repository managed via reprepro and signed with GPG keys. At runtime, hardened systemd units enforce privilege boundaries and strict CPU/memory limits through cgroups v2, verified with repeatable Bash stress-test benchmarks.",
    },
    highlights: {
      fr: [
        "Création d'unités systemd durcies (sandboxing, utilisateurs dédiés, redémarrage maîtrisé).",
        "Benchmarks mesurés d'isolation et de plafonnement CPU/RAM via cgroups v2.",
        "Packaging Debian (.deb) standardisé et automatisation des tâches d'administration en Bash.",
        "Mise en place d'un dépôt APT privé géré avec reprepro et signé cryptographiquement par GPG.",
      ],
      en: [
        "Hardened systemd service units with sandboxing directives, dedicated service accounts, and resilient restart policies.",
        "Empirical CPU and memory isolation benchmarks configured and validated through cgroups v2.",
        "Standardized Debian (.deb) packaging paired with Bash automation for reproducible operations.",
        "Private APT repository managed with reprepro and cryptographically signed with GPG.",
      ],
    },
    stack: [
      "Linux (Debian/Ubuntu)",
      "systemd",
      "cgroups v2",
      "GPG",
      "reprepro",
      "Debian Packaging (.deb)",
      "Bash",
    ],
  },
  {
    slug: "buntu-liggeey-campus-colobane",
    index: "04",
    year: "2025–2026",
    categoryKey: "business-apps",
    category: {
      fr: "Applications Métiers & Web",
      en: "Business & Web Applications",
    },
    context: {
      fr: "Génie Logiciel & Services Étudiants",
      en: "Software Engineering & Campus Services",
    },
    title: {
      fr: "Buntu Liggeey & Campus Colobane — Applications Métiers & Services Étudiants",
      en: "Buntu Liggeey & Campus Colobane — Business & Student Services Apps",
    },
    shortTitle: {
      fr: "Buntu Liggeey & Campus Colobane",
      en: "Buntu Liggeey & Campus Colobane",
    },
    summary: {
      fr: "Développement d'une plateforme desktop de mise en relation professionnelle (Buntu Liggeey) et d'une application web de services universitaires (Campus Colobane).",
      en: "Development of a desktop professional matchmaking platform (Buntu Liggeey) and a web platform for campus student services (Campus Colobane).",
    },
    overview: {
      fr: "Deux applications complémentaires ancrées dans des besoins concrets au Sénégal : Buntu Liggeey facilite la mise en relation structurée entre talents et opportunités professionnelles via un client desktop réactif, tandis que Campus Colobane centralise des services du quotidien destinés à la communauté étudiante sur le web.",
      en: "Two complementary applications grounded in real local needs in Senegal: Buntu Liggeey streamlines structured professional matchmaking through a responsive desktop client, while Campus Colobane centralizes everyday student services in a modern web interface.",
    },
    architecture: {
      fr: "Chaque projet a débuté par une conception rigoureuse Merise (MCD/MLD) et UML (cas d'utilisation, séquences, classes). Buntu Liggeey s'appuie sur Java 21, JavaFX et MySQL avec séparation claire entre vue, contrôleurs et accès aux données. Campus Colobane combine React/Next.js avec Supabase (PostgreSQL et authentification managée) pour offrir des workflows utilisateurs fluides et sécurisés.",
      en: "Each system began with formal Merise data modeling and UML design (use-case, sequence, and class diagrams). Buntu Liggeey is built with Java 21, JavaFX, and MySQL using clean layered separation across UI, controllers, and persistence. Campus Colobane pairs React/Next.js with Supabase (PostgreSQL and managed auth) to deliver responsive, secure user workflows.",
    },
    highlights: {
      fr: [
        "Modélisation complète Merise et UML garantissant l'intégrité des schémas métiers.",
        "Client desktop Buntu Liggeey en Java 21 & JavaFX connecté à une base MySQL structurée.",
        "Plateforme web Campus Colobane développée avec React/Next.js et Supabase (PostgreSQL).",
        "Interfaces ergonomiques centrées utilisateur, authentification sécurisée et workflows complets.",
      ],
      en: [
        "Thorough Merise and UML system modeling ensuring clean relational integrity.",
        "Buntu Liggeey desktop application engineered with Java 21, JavaFX, and MySQL.",
        "Campus Colobane web platform built with React/Next.js and Supabase (PostgreSQL).",
        "User-centered interfaces featuring secure authentication and end-to-end role workflows.",
      ],
    },
    stack: [
      "Java 21",
      "JavaFX",
      "MySQL",
      "Supabase",
      "PostgreSQL",
      "React",
      "Next.js",
      "Merise / UML",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectItem | undefined {
  const index = projects.findIndex((project) => project.slug === currentSlug);
  if (index === -1 || projects.length === 0) {
    return undefined;
  }
  return projects[(index + 1) % projects.length];
}
