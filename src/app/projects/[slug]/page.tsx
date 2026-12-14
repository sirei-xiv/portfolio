import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNextProject, getProjectBySlug, projects } from "@/data/projects";
import { ProjectDetailClient } from "@/components/ProjectDetailClient";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Projet introuvable",
    };
  }

  return {
    title: project.shortTitle.fr,
    description: project.summary.fr,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(slug);

  return <ProjectDetailClient project={project} nextProject={nextProject} />;
}
