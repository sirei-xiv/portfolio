import type { CSSProperties } from "react";
import {
  AppWindow,
  ArrowLeftRight,
  Boxes,
  BrainCircuit,
  Code2,
  Database,
  FileSearch,
  Gauge,
  KeyRound,
  Network,
  Package,
  Server,
  Settings2,
  Shield,
  ShieldCheck,
  Waypoints,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { brandIconPaths, type BrandIconKey } from "@/data/brandIcons";

type SkillIconSpec =
  | {
      kind: "brand";
      key: BrandIconKey;
      light: string;
      dark: string;
    }
  | {
      kind: "lucide";
      Icon: LucideIcon;
      light: string;
      dark: string;
    };

const AWS_LIGHT = "#D97706";
const AWS_DARK = "#FF9900";
const EMERALD_LIGHT = "#059669";
const EMERALD_DARK = "#34D399";

const SKILL_ICON_MAP: Record<string, SkillIconSpec> = {
  // Full-Stack Development
  typescript: { kind: "brand", key: "typescript", light: "#3178C6", dark: "#4A94E8" },
  javascript: { kind: "brand", key: "javascript", light: "#CA8A04", dark: "#F7DF1E" },
  react: { kind: "brand", key: "react", light: "#0891B2", dark: "#61DAFB" },
  "next.js": { kind: "brand", key: "nextjs", light: "#09090B", dark: "#FAFAFA" },
  sveltekit: { kind: "brand", key: "svelte", light: "#FF3E00", dark: "#FF5722" },
  python: { kind: "brand", key: "python", light: "#3776AB", dark: "#5B9BD5" },
  fastapi: { kind: "brand", key: "fastapi", light: "#009688", dark: "#26A69A" },
  celery: { kind: "brand", key: "celery", light: "#37814A", dark: "#52B76A" },
  java: { kind: "brand", key: "openjdk", light: "#EA580C", dark: "#FB923C" },
  "java 21": { kind: "brand", key: "openjdk", light: "#EA580C", dark: "#FB923C" },
  "spring boot": { kind: "brand", key: "springboot", light: "#5FA134", dark: "#6DB33F" },
  javafx: { kind: "lucide", Icon: AppWindow, light: "#EA580C", dark: "#FB923C" },
  php: { kind: "brand", key: "php", light: "#6B6FA8", dark: "#8993BE" },
  laravel: { kind: "brand", key: "laravel", light: "#FF2D20", dark: "#FF4F44" },
  c: { kind: "brand", key: "c", light: "#4B6B94", dark: "#9BB6D6" },
  "html5 / css3": { kind: "brand", key: "html5", light: "#E34F26", dark: "#F16529" },

  // Data, AI & Databases
  postgresql: { kind: "brand", key: "postgresql", light: "#336791", dark: "#699ECA" },
  mysql: { kind: "brand", key: "mysql", light: "#00758F", dark: "#4EA8C2" },
  "oracle database 19c": { kind: "lucide", Icon: Database, light: "#DC2626", dark: "#F87171" },
  redis: { kind: "brand", key: "redis", light: "#DC382D", dark: "#FF5A4F" },
  minio: { kind: "brand", key: "minio", light: "#C72E49", dark: "#E84C68" },
  camembert: { kind: "lucide", Icon: BrainCircuit, light: EMERALD_LIGHT, dark: EMERALD_DARK },
  spacy: { kind: "brand", key: "spacy", light: "#09A3D5", dark: "#22C3F0" },
  "tf-idf": { kind: "lucide", Icon: FileSearch, light: EMERALD_LIGHT, dark: EMERALD_DARK },
  "modélisation merise": { kind: "lucide", Icon: Workflow, light: EMERALD_LIGHT, dark: EMERALD_DARK },
  "merise modeling": { kind: "lucide", Icon: Workflow, light: EMERALD_LIGHT, dark: EMERALD_DARK },
  "merise / uml": { kind: "lucide", Icon: Workflow, light: EMERALD_LIGHT, dark: EMERALD_DARK },
  uml: { kind: "lucide", Icon: Boxes, light: EMERALD_LIGHT, dark: EMERALD_DARK },
  supabase: { kind: "brand", key: "supabase", light: "#16A34A", dark: "#3FCF8E" },

  // Systems, Networking & Cloud
  "linux (debian / ubuntu)": { kind: "brand", key: "linux", light: "#CA8A04", dark: "#FCC624" },
  "linux (debian/ubuntu)": { kind: "brand", key: "linux", light: "#CA8A04", dark: "#FCC624" },
  docker: { kind: "brand", key: "docker", light: "#1D63ED", dark: "#38BDF8" },
  "aws ec2": { kind: "lucide", Icon: Server, light: AWS_LIGHT, dark: AWS_DARK },
  ec2: { kind: "lucide", Icon: Server, light: AWS_LIGHT, dark: AWS_DARK },
  "aws vpc": { kind: "lucide", Icon: Network, light: AWS_LIGHT, dark: AWS_DARK },
  "subnets publics/privés": { kind: "lucide", Icon: Network, light: AWS_LIGHT, dark: AWS_DARK },
  "public/private subnets": { kind: "lucide", Icon: Network, light: AWS_LIGHT, dark: AWS_DARK },
  "aws rds": { kind: "lucide", Icon: Database, light: AWS_LIGHT, dark: AWS_DARK },
  rds: { kind: "lucide", Icon: Database, light: AWS_LIGHT, dark: AWS_DARK },
  "aws iam & kms": { kind: "lucide", Icon: ShieldCheck, light: AWS_LIGHT, dark: AWS_DARK },
  iam: { kind: "lucide", Icon: ShieldCheck, light: AWS_LIGHT, dark: AWS_DARK },
  kms: { kind: "lucide", Icon: KeyRound, light: AWS_LIGHT, dark: AWS_DARK },
  "aws alb": { kind: "lucide", Icon: Waypoints, light: AWS_LIGHT, dark: AWS_DARK },
  alb: { kind: "lucide", Icon: Waypoints, light: AWS_LIGHT, dark: AWS_DARK },
  "security groups": { kind: "lucide", Icon: Shield, light: AWS_LIGHT, dark: AWS_DARK },
  "iptables nat instance": { kind: "lucide", Icon: ArrowLeftRight, light: AWS_LIGHT, dark: AWS_DARK },
  systemd: { kind: "lucide", Icon: Settings2, light: EMERALD_LIGHT, dark: EMERALD_DARK },
  "cgroups v2": { kind: "lucide", Icon: Gauge, light: EMERALD_LIGHT, dark: EMERALD_DARK },
  "cisco / réseaux": { kind: "brand", key: "cisco", light: "#049FD9", dark: "#38BDF8" },
  "cisco / networking": { kind: "brand", key: "cisco", light: "#049FD9", dark: "#38BDF8" },
  bash: { kind: "brand", key: "bash", light: "#3D8B1E", dark: "#4EAA25" },
  git: { kind: "brand", key: "git", light: "#F03C2E", dark: "#F45C4E" },
  gpg: { kind: "brand", key: "gpg", light: "#0093DD", dark: "#38BDF8" },
  "debian packaging (.deb)": { kind: "brand", key: "debian", light: "#A81D33", dark: "#E14B62" },
  reprepro: { kind: "lucide", Icon: Package, light: EMERALD_LIGHT, dark: EMERALD_DARK },

  // Continuous Learning / Exploring
  go: { kind: "brand", key: "go", light: "#0097BE", dark: "#00ADD8" },
  angular: { kind: "brand", key: "angular", light: "#DD0031", dark: "#F43F5E" },
  ruby: { kind: "brand", key: "ruby", light: "#CC342D", dark: "#E04F48" },
};

const DEFAULT_SPEC: SkillIconSpec = {
  kind: "lucide",
  Icon: Code2,
  light: EMERALD_LIGHT,
  dark: EMERALD_DARK,
};

function getSkillSpec(label: string): SkillIconSpec {
  return SKILL_ICON_MAP[label.trim().toLowerCase()] ?? DEFAULT_SPEC;
}

export type SkillBadgeVariant = "skill" | "exploring" | "project-card" | "project-modal" | "project-detail";

const VARIANT_CLASSES: Record<
  SkillBadgeVariant,
  { badge: string; icon: string }
> = {
  skill: {
    badge:
      "inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-900",
    icon: "h-3.5 w-3.5 shrink-0",
  },
  exploring: {
    badge:
      "inline-flex items-center gap-1.5 rounded border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-xs text-zinc-700 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-600",
    icon: "h-3.5 w-3.5 shrink-0",
  },
  "project-card": {
    badge:
      "inline-flex items-center gap-1.5 rounded border border-zinc-200/90 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-700 transition-colors hover:border-zinc-400 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-900",
    icon: "h-3 w-3 shrink-0",
  },
  "project-modal": {
    badge:
      "inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 transition-colors hover:border-zinc-400 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600",
    icon: "h-3.5 w-3.5 shrink-0",
  },
  "project-detail": {
    badge:
      "inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs text-zinc-800 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600",
    icon: "h-3.5 w-3.5 shrink-0",
  },
};

interface SkillBadgeProps {
  label: string;
  variant?: SkillBadgeVariant;
}

export function SkillBadge({ label, variant = "skill" }: SkillBadgeProps) {
  const spec = getSkillSpec(label);
  const styles = VARIANT_CLASSES[variant];
  const colorVars = {
    "--skill-light": spec.light,
    "--skill-dark": spec.dark,
  } as CSSProperties;

  return (
    <span className={`skill-badge ${styles.badge}`} style={colorVars}>
      {spec.kind === "brand" ? (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={`skill-icon text-zinc-500 transition-colors duration-150 dark:text-zinc-400 ${styles.icon}`}
        >
          <path d={brandIconPaths[spec.key]} />
        </svg>
      ) : (
        <spec.Icon
          aria-hidden="true"
          strokeWidth={1.85}
          className={`skill-icon text-zinc-500 transition-colors duration-150 dark:text-zinc-400 ${styles.icon}`}
        />
      )}
      <span>{label}</span>
    </span>
  );
}
