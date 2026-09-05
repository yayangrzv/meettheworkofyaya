import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAdjacentProject, getProjectBySlug, projects } from "@/lib/data";
import CaseStudy from "@/components/CaseStudy";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const title = `${project.title} — Yayang Rahmadina`;
  const description = project.tagline.en;

  return {
    title,
    description,
    openGraph: { title, description, type: "article" },
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getAdjacentProject(slug);

  return <CaseStudy project={project} nextProject={nextProject} />;
}
