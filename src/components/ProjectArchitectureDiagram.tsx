"use client";

import { useId } from "react";
import type { Locale } from "@/i18n/types";
import { useLanguage } from "@/context/LanguageContext";

interface ProjectArchitectureDiagramProps {
  slug: string;
  compact?: boolean;
}

const FONT_SANS = "var(--font-sans), ui-sans-serif, system-ui, sans-serif";
const FONT_MONO = "var(--font-mono), ui-monospace, SFMono-Regular, monospace";

function NlpPlatformDiagram({
  locale,
  markerId,
}: {
  locale: Locale;
  markerId: string;
}) {
  const isFr = locale === "fr";
  const arrowEnd = `url(#${markerId})`;

  return (
    <svg
      viewBox="0 0 760 340"
      role="img"
      aria-label={
        isFr
          ? "Schéma d'architecture de la plateforme de dépôts académiques et pipeline NLP hybride"
          : "Architecture diagram of the academic repository platform and hybrid NLP pipeline"
      }
      className="h-auto w-full select-none"
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            d="M 0 1.5 L 8.5 5 L 0 8.5 z"
            className="fill-zinc-400 dark:fill-zinc-500"
          />
        </marker>
      </defs>

      {/* Outer Docker Container */}
      <rect
        x="16"
        y="14"
        width="728"
        height="312"
        rx="12"
        strokeDasharray="5 4"
        strokeWidth="1.25"
        className="fill-zinc-50/40 stroke-zinc-300 dark:fill-zinc-950/40 dark:stroke-zinc-800"
      />
      <text
        x="730"
        y="34"
        textAnchor="end"
        fontFamily={FONT_MONO}
        fontSize="10"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr
          ? "DOCKER · ARCHITECTURE CONTENEURISÉE"
          : "DOCKER · CONTAINERIZED ARCHITECTURE"}
      </text>

      {/* Box A: React + TypeScript */}
      <rect
        x="36"
        y="54"
        width="178"
        height="66"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="125"
        y="80"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12.5"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        React + TypeScript
      </text>
      <text
        x="125"
        y="100"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "Étudiant · Encadreur · Jury" : "Student · Advisor · Admin"}
      </text>

      {/* Arrow A -> B */}
      <line
        x1="214"
        y1="87"
        x2="262"
        y2="87"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
      <text
        x="238"
        y="79"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        HTTPS
      </text>

      {/* Box B: FastAPI */}
      <rect
        x="266"
        y="54"
        width="186"
        height="66"
        rx="8"
        strokeWidth="1.4"
        className="fill-white stroke-emerald-500/70 dark:fill-zinc-900 dark:stroke-emerald-500/50"
      />
      <text
        x="359"
        y="80"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12.5"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        FastAPI
      </text>
      <text
        x="359"
        y="100"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-emerald-700 dark:fill-emerald-400"
      >
        {isFr ? "API REST · Validation rôles" : "REST API · Role Workflow"}
      </text>

      {/* Arrows B -> MinIO & MySQL */}
      <line
        x1="452"
        y1="72"
        x2="512"
        y2="72"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
      <text
        x="482"
        y="65"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        PDF
      </text>

      <line
        x1="452"
        y1="108"
        x2="512"
        y2="108"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
      <text
        x="482"
        y="101"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        SQL
      </text>

      {/* Box C1: MinIO */}
      <rect
        x="516"
        y="46"
        width="208"
        height="46"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="620"
        y="66"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        MinIO (S3)
      </text>
      <text
        x="620"
        y="82"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "Stockage objet PDF" : "S3 PDF Object Storage"}
      </text>

      {/* Box C2: MySQL */}
      <rect
        x="516"
        y="102"
        width="208"
        height="46"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="620"
        y="122"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        MySQL
      </text>
      <text
        x="620"
        y="138"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "Métadonnées & Workflows" : "Metadata & Workflows"}
      </text>

      {/* Orthogonal Arrow FastAPI -> Redis */}
      <path
        d="M 359 120 V 142 H 125 V 162"
        fill="none"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
      <text
        x="242"
        y="136"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "Tâches asynchrones" : "Async Jobs"}
      </text>

      {/* Box D: Redis */}
      <rect
        x="36"
        y="166"
        width="178"
        height="60"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="125"
        y="191"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12.5"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        Redis
      </text>
      <text
        x="125"
        y="209"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "Broker & File d'attente" : "Broker & Task Queue"}
      </text>

      {/* Arrow Redis -> Celery */}
      <line
        x1="214"
        y1="196"
        x2="262"
        y2="196"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />

      {/* Box E: Celery Workers */}
      <rect
        x="266"
        y="166"
        width="186"
        height="60"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="359"
        y="191"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12.5"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        Celery Workers
      </text>
      <text
        x="359"
        y="209"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "Extraction & Indexation" : "Parsing & Indexing"}
      </text>

      {/* Orthogonal Arrow Celery -> MySQL (Persist Scores) */}
      <path
        d="M 452 196 H 620 V 152"
        fill="none"
        strokeWidth="1.25"
        strokeDasharray="4 3"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
      <text
        x="538"
        y="189"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "Persistance scores" : "Persist Scores"}
      </text>

      {/* Arrow Celery -> Hybrid NLP Engine */}
      <line
        x1="359"
        y1="226"
        x2="359"
        y2="244"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />

      {/* Hybrid NLP Pipeline Zone */}
      <rect
        x="36"
        y="248"
        width="688"
        height="64"
        rx="10"
        strokeWidth="1.35"
        className="fill-emerald-50/60 stroke-emerald-500/50 dark:fill-emerald-950/20 dark:stroke-emerald-500/40"
      />
      <text
        x="50"
        y="264"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        fontWeight="600"
        className="fill-emerald-700 dark:fill-emerald-400"
      >
        {isFr ? "PIPELINE NLP HYBRIDE" : "HYBRID NLP PIPELINE"}
      </text>

      {/* NLP Pill 1 */}
      <rect
        x="50"
        y="272"
        width="196"
        height="30"
        rx="6"
        strokeWidth="1"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="148"
        y="291"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="10.5"
        className="fill-zinc-800 dark:fill-zinc-200"
      >
        {isFr ? "TF-IDF + spaCy (Lexical)" : "TF-IDF + spaCy (Lexical)"}
      </text>

      <text
        x="260"
        y="291"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="12"
        fontWeight="600"
        className="fill-emerald-600 dark:fill-emerald-400"
      >
        +
      </text>

      {/* NLP Pill 2 */}
      <rect
        x="274"
        y="272"
        width="206"
        height="30"
        rx="6"
        strokeWidth="1"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="377"
        y="291"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="10.5"
        className="fill-zinc-800 dark:fill-zinc-200"
      >
        {isFr ? "CamemBERT (Sémantique)" : "CamemBERT (Semantic)"}
      </text>

      <line
        x1="480"
        y1="287"
        x2="502"
        y2="287"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-emerald-600 dark:stroke-emerald-400"
      />

      {/* NLP Pill 3 */}
      <rect
        x="506"
        y="272"
        width="204"
        height="30"
        rx="6"
        strokeWidth="1.2"
        className="fill-emerald-600/10 stroke-emerald-600/50 dark:fill-emerald-500/15 dark:stroke-emerald-400/50"
      />
      <text
        x="608"
        y="291"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="10.5"
        fontWeight="600"
        className="fill-emerald-800 dark:fill-emerald-300"
      >
        {isFr ? "Score de similarité" : "Similarity Score"}
      </text>
    </svg>
  );
}

function AwsCloudDiagram({
  locale,
  markerId,
}: {
  locale: Locale;
  markerId: string;
}) {
  const isFr = locale === "fr";
  const arrowEnd = `url(#${markerId})`;

  return (
    <svg
      viewBox="0 0 760 340"
      role="img"
      aria-label={
        isFr
          ? "Schéma d'architecture cloud AWS multi-couches pour OctaForce"
          : "Multi-tier AWS cloud architecture diagram for OctaForce"
      }
      className="h-auto w-full select-none"
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            d="M 0 1.5 L 8.5 5 L 0 8.5 z"
            className="fill-zinc-400 dark:fill-zinc-500"
          />
        </marker>
      </defs>

      {/* External Internet Node */}
      <rect
        x="48"
        y="10"
        width="178"
        height="36"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="137"
        y="32"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="10.5"
        fontWeight="600"
        className="fill-zinc-800 dark:fill-zinc-200"
      >
        {isFr ? "Internet / Utilisateurs" : "Internet / Users"}
      </text>

      {/* Outer AWS VPC Frame */}
      <rect
        x="16"
        y="64"
        width="728"
        height="264"
        rx="12"
        strokeDasharray="5 4"
        strokeWidth="1.25"
        className="fill-zinc-50/40 stroke-zinc-300 dark:fill-zinc-950/40 dark:stroke-zinc-800"
      />
      <text
        x="730"
        y="83"
        textAnchor="end"
        fontFamily={FONT_MONO}
        fontSize="10"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr
          ? "AWS VPC · SEGMENTATION MULTI-AZ"
          : "AWS VPC · MULTI-AZ SEGMENTATION"}
      </text>

      {/* Tier 1: Public Subnet */}
      <rect
        x="34"
        y="96"
        width="206"
        height="172"
        rx="10"
        strokeWidth="1.15"
        className="fill-zinc-100/70 stroke-zinc-300 dark:fill-zinc-900/50 dark:stroke-zinc-800"
      />
      <text
        x="48"
        y="114"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        fontWeight="600"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        PUBLIC SUBNET
      </text>

      {/* Arrow Internet -> ALB */}
      <line
        x1="137"
        y1="46"
        x2="137"
        y2="122"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
      <text
        x="148"
        y="59"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        HTTPS
      </text>

      {/* Box 1a: ALB */}
      <rect
        x="48"
        y="126"
        width="178"
        height="56"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="137"
        y="150"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12.5"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        AWS ALB
      </text>
      <text
        x="137"
        y="168"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "Load Balancer · Ingress" : "Load Balancer · Ingress"}
      </text>

      {/* Box 1b: NAT Instance */}
      <rect
        x="48"
        y="198"
        width="178"
        height="56"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="137"
        y="222"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12.5"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        NAT Instance
      </text>
      <text
        x="137"
        y="240"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "iptables · Egress maîtrisé" : "iptables · Custom Egress"}
      </text>

      {/* Tier 2: Private App Subnet */}
      <rect
        x="278"
        y="96"
        width="206"
        height="172"
        rx="10"
        strokeWidth="1.35"
        className="fill-emerald-50/50 stroke-emerald-500/50 dark:fill-emerald-950/20 dark:stroke-emerald-500/40"
      />
      <text
        x="292"
        y="114"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        fontWeight="600"
        className="fill-emerald-700 dark:fill-emerald-400"
      >
        PRIVATE APP SUBNET
      </text>

      {/* Box 2: EC2 */}
      <rect
        x="292"
        y="142"
        width="178"
        height="90"
        rx="8"
        strokeWidth="1.35"
        className="fill-white stroke-emerald-500/60 dark:fill-zinc-900 dark:stroke-emerald-500/50"
      />
      <text
        x="381"
        y="172"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="13"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        AWS EC2
      </text>
      <text
        x="381"
        y="193"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-600 dark:fill-zinc-400"
      >
        {isFr ? "Instances applicatives" : "Private App Instances"}
      </text>
      <text
        x="381"
        y="212"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-emerald-700 dark:fill-emerald-400"
      >
        {isFr ? "Isolées · Sans IP publique" : "Isolated · No Public IP"}
      </text>

      {/* Arrows Tier 1 <-> Tier 2 */}
      <line
        x1="226"
        y1="156"
        x2="288"
        y2="156"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
      <text
        x="257"
        y="149"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        SG
      </text>

      <line
        x1="292"
        y1="224"
        x2="230"
        y2="224"
        strokeWidth="1.25"
        strokeDasharray="4 3"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
      <text
        x="261"
        y="217"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        Egress
      </text>

      {/* Tier 3: Isolated Data Subnet */}
      <rect
        x="522"
        y="96"
        width="204"
        height="172"
        rx="10"
        strokeWidth="1.15"
        className="fill-zinc-100/70 stroke-zinc-300 dark:fill-zinc-900/50 dark:stroke-zinc-800"
      />
      <text
        x="536"
        y="114"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        fontWeight="600"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        ISOLATED DATA SUBNET
      </text>

      {/* Box 3: Amazon RDS */}
      <rect
        x="536"
        y="142"
        width="176"
        height="90"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="624"
        y="172"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="13"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        Amazon RDS
      </text>
      <text
        x="624"
        y="193"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-600 dark:fill-zinc-400"
      >
        {isFr ? "Base relationnelle isolée" : "Isolated RDBMS Tier"}
      </text>
      <text
        x="624"
        y="212"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-emerald-700 dark:fill-emerald-400"
      >
        {isFr ? "Chiffrée · AWS KMS" : "Encrypted · AWS KMS"}
      </text>

      {/* Arrow Tier 2 -> Tier 3 */}
      <line
        x1="470"
        y1="187"
        x2="532"
        y2="187"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
      <text
        x="501"
        y="179"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        SG · SQL
      </text>

      {/* Bottom Security Governance Strip */}
      <rect
        x="34"
        y="280"
        width="692"
        height="34"
        rx="7"
        strokeWidth="1"
        className="fill-white stroke-zinc-200 dark:fill-zinc-900 dark:stroke-zinc-800"
      />
      <text
        x="380"
        y="301"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="10"
        className="fill-zinc-600 dark:fill-zinc-300"
      >
        {isFr
          ? "AWS IAM (Moindre privilège)   ·   Security Groups chaînés   ·   AWS KMS (Chiffrement au repos)"
          : "AWS IAM (Least Privilege)   ·   Chained Security Groups   ·   AWS KMS (Encryption at Rest)"}
      </text>
    </svg>
  );
}

function LinuxPackagingDiagram({
  locale,
  markerId,
}: {
  locale: Locale;
  markerId: string;
}) {
  const isFr = locale === "fr";
  const arrowEnd = `url(#${markerId})`;

  return (
    <svg
      viewBox="0 0 760 330"
      role="img"
      aria-label={
        isFr
          ? "Schéma du pipeline de packaging Debian et d'exécution Linux durcie pour Planothèque"
          : "Debian packaging pipeline and hardened Linux runtime diagram for Planothèque"
      }
      className="h-auto w-full select-none"
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            d="M 0 1.5 L 8.5 5 L 0 8.5 z"
            className="fill-zinc-400 dark:fill-zinc-500"
          />
        </marker>
      </defs>

      {/* Stage 1: Release & Packaging Pipeline */}
      <rect
        x="20"
        y="16"
        width="720"
        height="112"
        rx="10"
        strokeDasharray="5 4"
        strokeWidth="1.25"
        className="fill-zinc-50/40 stroke-zinc-300 dark:fill-zinc-950/40 dark:stroke-zinc-800"
      />
      <text
        x="36"
        y="36"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        fontWeight="600"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr
          ? "CHAÎNE DE PACKAGING & DISTRIBUTION"
          : "RELEASE & DISTRIBUTION PIPELINE"}
      </text>

      {/* Box 1: App Sources */}
      <rect
        x="36"
        y="50"
        width="180"
        height="62"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="126"
        y="76"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        {isFr ? "Sources & Scripts" : "App & Scripts"}
      </text>
      <text
        x="126"
        y="94"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "Cycle de vie & Bash" : "Lifecycle & Bash"}
      </text>

      {/* Arrow 1 -> 2 */}
      <line
        x1="216"
        y1="81"
        x2="264"
        y2="81"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />

      {/* Box 2: Debian Packaging */}
      <rect
        x="268"
        y="50"
        width="206"
        height="62"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="371"
        y="76"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        Debian Packaging (.deb)
      </text>
      <text
        x="371"
        y="94"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "Paquet natif reproductible" : "Reproducible Native Artifact"}
      </text>

      {/* Arrow 2 -> 3 */}
      <line
        x1="474"
        y1="81"
        x2="520"
        y2="81"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />

      {/* Box 3: reprepro + GPG */}
      <rect
        x="524"
        y="50"
        width="200"
        height="62"
        rx="8"
        strokeWidth="1.4"
        className="fill-white stroke-emerald-500/70 dark:fill-zinc-900 dark:stroke-emerald-500/50"
      />
      <text
        x="624"
        y="76"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        reprepro + GPG
      </text>
      <text
        x="624"
        y="94"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-emerald-700 dark:fill-emerald-400"
      >
        {isFr ? "Dépôt APT privé signé" : "Signed Private APT Repo"}
      </text>

      {/* Connector APT -> Linux Runtime */}
      <line
        x1="624"
        y1="112"
        x2="624"
        y2="156"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
      <text
        x="612"
        y="147"
        textAnchor="end"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr
          ? "apt install / upgrade (vérif. GPG)"
          : "apt install / upgrade (GPG verify)"}
      </text>

      {/* Stage 2: Hardened Linux Server */}
      <rect
        x="20"
        y="160"
        width="720"
        height="152"
        rx="12"
        strokeWidth="1.35"
        className="fill-emerald-50/45 stroke-emerald-500/50 dark:fill-emerald-950/20 dark:stroke-emerald-500/40"
      />
      <text
        x="36"
        y="181"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        fontWeight="600"
        className="fill-emerald-700 dark:fill-emerald-400"
      >
        {isFr
          ? "EXÉCUTION DURCIE · LINUX (DEBIAN / UBUNTU)"
          : "HARDENED RUNTIME · LINUX (DEBIAN / UBUNTU)"}
      </text>

      {/* Card 1: systemd */}
      <rect
        x="36"
        y="196"
        width="210"
        height="98"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="141"
        y="224"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12.5"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        systemd Unit
      </text>
      <text
        x="141"
        y="246"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-600 dark:fill-zinc-400"
      >
        {isFr ? "Sandboxing & user dédié" : "Sandboxing & Service User"}
      </text>
      <text
        x="141"
        y="266"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "Redémarrage maîtrisé" : "Resilient Restart Policy"}
      </text>

      {/* Arrow Card 1 -> Card 2 */}
      <line
        x1="246"
        y1="245"
        x2="272"
        y2="245"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />

      {/* Card 2: cgroups v2 */}
      <rect
        x="276"
        y="196"
        width="208"
        height="98"
        rx="8"
        strokeWidth="1.4"
        className="fill-white stroke-emerald-500/70 dark:fill-zinc-900 dark:stroke-emerald-500/50"
      />
      <text
        x="380"
        y="224"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12.5"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        cgroups v2
      </text>
      <text
        x="380"
        y="246"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-emerald-700 dark:fill-emerald-400"
      >
        {isFr ? "Quotas CPU & RAM stricts" : "Strict CPU & RAM Quotas"}
      </text>
      <text
        x="380"
        y="266"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "Isolation de ressources" : "Resource Isolation"}
      </text>

      {/* Arrow Card 2 -> Card 3 */}
      <line
        x1="484"
        y1="245"
        x2="510"
        y2="245"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />

      {/* Card 3: Bash Benchmarks */}
      <rect
        x="514"
        y="196"
        width="210"
        height="98"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="619"
        y="224"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12.5"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        Benchmarks Bash
      </text>
      <text
        x="619"
        y="246"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-600 dark:fill-zinc-400"
      >
        {isFr ? "Tests de charge mesurés" : "Empirical Stress Tests"}
      </text>
      <text
        x="619"
        y="266"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr ? "Validation reproductible" : "Repeatable Verification"}
      </text>
    </svg>
  );
}

function BusinessAppsDiagram({
  locale,
  markerId,
}: {
  locale: Locale;
  markerId: string;
}) {
  const isFr = locale === "fr";
  const arrowEnd = `url(#${markerId})`;

  return (
    <svg
      viewBox="0 0 760 330"
      role="img"
      aria-label={
        isFr
          ? "Schéma d'architecture comparé de Buntu Liggeey (Desktop JavaFX) et Campus Colobane (Web Next.js & Supabase)"
          : "Side-by-side architecture diagram of Buntu Liggeey (JavaFX Desktop) and Campus Colobane (Next.js & Supabase Web)"
      }
      className="h-auto w-full select-none"
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            d="M 0 1.5 L 8.5 5 L 0 8.5 z"
            className="fill-zinc-400 dark:fill-zinc-500"
          />
        </marker>
      </defs>

      {/* Top Shared Foundation */}
      <rect
        x="20"
        y="16"
        width="720"
        height="58"
        rx="10"
        strokeWidth="1.35"
        className="fill-emerald-50/50 stroke-emerald-500/50 dark:fill-emerald-950/20 dark:stroke-emerald-500/40"
      />
      <text
        x="380"
        y="40"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="10.5"
        fontWeight="600"
        className="fill-emerald-700 dark:fill-emerald-400"
      >
        {isFr
          ? "CONCEPTION COMMUNE · MERISE (MCD / MLD) & UML"
          : "SHARED DESIGN · MERISE (MCD / MLD) & UML"}
      </text>
      <text
        x="380"
        y="59"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        className="fill-zinc-600 dark:fill-zinc-400"
      >
        {isFr
          ? "Cas d'utilisation · Diagrammes de classes & séquences · Intégrité relationnelle"
          : "Use Cases · Class & Sequence Diagrams · Relational Schema Integrity"}
      </text>

      {/* Split Connectors */}
      <line
        x1="193"
        y1="74"
        x2="193"
        y2="100"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
      <line
        x1="567"
        y1="74"
        x2="567"
        y2="100"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />

      {/* Left Column: Buntu Liggeey */}
      <rect
        x="20"
        y="104"
        width="346"
        height="210"
        rx="12"
        strokeDasharray="5 4"
        strokeWidth="1.25"
        className="fill-zinc-50/40 stroke-zinc-300 dark:fill-zinc-950/40 dark:stroke-zinc-800"
      />
      <text
        x="38"
        y="125"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        fontWeight="600"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr
          ? "BUNTU LIGGEEY · CLIENT DESKTOP"
          : "BUNTU LIGGEEY · DESKTOP CLIENT"}
      </text>

      {/* Left Layer 1 */}
      <rect
        x="38"
        y="138"
        width="310"
        height="42"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="193"
        y="156"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        JavaFX UI
      </text>
      <text
        x="193"
        y="171"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr
          ? "Mise en relation pro · Client réactif"
          : "Matchmaking · Responsive Desktop UI"}
      </text>

      <line
        x1="193"
        y1="180"
        x2="193"
        y2="194"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />

      {/* Left Layer 2 */}
      <rect
        x="38"
        y="196"
        width="310"
        height="42"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="193"
        y="214"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        Java 21
      </text>
      <text
        x="193"
        y="229"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr
          ? "Contrôleurs, services & accès données"
          : "Controllers, Services & Data Access"}
      </text>

      <line
        x1="193"
        y1="238"
        x2="193"
        y2="252"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />

      {/* Left Layer 3 */}
      <rect
        x="38"
        y="254"
        width="310"
        height="42"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="193"
        y="272"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        MySQL
      </text>
      <text
        x="193"
        y="287"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr
          ? "Base relationnelle structurée"
          : "Structured Relational Database"}
      </text>

      {/* Right Column: Campus Colobane */}
      <rect
        x="394"
        y="104"
        width="346"
        height="210"
        rx="12"
        strokeDasharray="5 4"
        strokeWidth="1.25"
        className="fill-zinc-50/40 stroke-zinc-300 dark:fill-zinc-950/40 dark:stroke-zinc-800"
      />
      <text
        x="412"
        y="125"
        fontFamily={FONT_MONO}
        fontSize="9.5"
        fontWeight="600"
        className="fill-emerald-700 dark:fill-emerald-400"
      >
        {isFr
          ? "CAMPUS COLOBANE · PLATEFORME WEB"
          : "CAMPUS COLOBANE · WEB PLATFORM"}
      </text>

      {/* Right Layer 1 */}
      <rect
        x="412"
        y="138"
        width="310"
        height="42"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="567"
        y="156"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        React / Next.js
      </text>
      <text
        x="567"
        y="171"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr
          ? "Services étudiants & workflows web"
          : "Campus Services & User Workflows"}
      </text>

      <line
        x1="567"
        y1="180"
        x2="567"
        y2="194"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />

      {/* Right Layer 2 */}
      <rect
        x="412"
        y="196"
        width="310"
        height="42"
        rx="8"
        strokeWidth="1.35"
        className="fill-white stroke-emerald-500/60 dark:fill-zinc-900 dark:stroke-emerald-500/50"
      />
      <text
        x="567"
        y="214"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        Supabase
      </text>
      <text
        x="567"
        y="229"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-emerald-700 dark:fill-emerald-400"
      >
        {isFr
          ? "Authentification & API managée"
          : "Managed Authentication & API"}
      </text>

      <line
        x1="567"
        y1="238"
        x2="567"
        y2="252"
        strokeWidth="1.25"
        markerEnd={arrowEnd}
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />

      {/* Right Layer 3 */}
      <rect
        x="412"
        y="254"
        width="310"
        height="42"
        rx="8"
        strokeWidth="1.25"
        className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700"
      />
      <text
        x="567"
        y="272"
        textAnchor="middle"
        fontFamily={FONT_SANS}
        fontSize="12"
        fontWeight="600"
        className="fill-zinc-900 dark:fill-zinc-100"
      >
        PostgreSQL
      </text>
      <text
        x="567"
        y="287"
        textAnchor="middle"
        fontFamily={FONT_MONO}
        fontSize="9"
        className="fill-zinc-500 dark:fill-zinc-400"
      >
        {isFr
          ? "Persistance & contrôle d'accès"
          : "Relational Storage & Access Control"}
      </text>
    </svg>
  );
}

const DIAGRAM_TAGS: Record<string, string> = {
  "plateforme-depots-academiques-nlp": "FastAPI · Celery · NLP",
  "octaforce-architecture-cloud-aws": "VPC · ALB · NAT · RDS",
  "planotheque-linux-packaging-debian": ".deb · APT · systemd",
  "buntu-liggeey-campus-colobane": "JavaFX · Next.js · Supabase",
};

export function ProjectArchitectureDiagram({
  slug,
  compact = false,
}: ProjectArchitectureDiagramProps) {
  const { locale, t } = useLanguage();
  const rawId = useId();
  const markerId = `arch-arrow-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const renderDiagram = () => {
    switch (slug) {
      case "plateforme-depots-academiques-nlp":
        return <NlpPlatformDiagram locale={locale} markerId={markerId} />;
      case "octaforce-architecture-cloud-aws":
        return <AwsCloudDiagram locale={locale} markerId={markerId} />;
      case "planotheque-linux-packaging-debian":
        return <LinuxPackagingDiagram locale={locale} markerId={markerId} />;
      case "buntu-liggeey-campus-colobane":
        return <BusinessAppsDiagram locale={locale} markerId={markerId} />;
      default:
        return null;
    }
  };

  const diagram = renderDiagram();
  if (!diagram) {
    return null;
  }

  return (
    <figure className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800/90 dark:bg-zinc-950/70">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 bg-zinc-50/80 px-4 py-2.5 font-mono text-[11px] dark:border-zinc-800/80 dark:bg-zinc-900/50">
        <span className="inline-flex items-center gap-2 uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
          <span
            className="h-1.5 w-1.5 rounded-full bg-emerald-500"
            aria-hidden="true"
          />
          <span>{t.projects.architectureDiagramLabel}</span>
        </span>
        {DIAGRAM_TAGS[slug] && (
          <span className="text-zinc-400 dark:text-zinc-500">
            {DIAGRAM_TAGS[slug]}
          </span>
        )}
      </figcaption>
      <div
        className={`bg-engineering-grid overflow-x-auto ${
          compact ? "p-3 sm:p-4" : "p-4 sm:p-6"
        }`}
      >
        <div className="min-w-[540px]">{diagram}</div>
      </div>
    </figure>
  );
}
