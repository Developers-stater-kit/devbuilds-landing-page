import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/studio/shared/cta-band";
import { CaseScreens, CaseStory, NextProject } from "@/components/studio/work/case-study";
import { PROJECTS, getNextProject, getProject } from "@/lib/studio/projects";
import { pageMetadata } from "@/lib/studio/site";

type Props = { params: Promise<{ slug: string }> };

// Unknown slugs get the finished 404 page. Remove this once slugs come from a database.
export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata(
    `${project.name}, ${project.label.toLowerCase()} project`,
    project.summary,
    `/work/${project.slug}`
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  return (
    <>
      <CaseStory project={project} />
      <CaseScreens project={project} />
      <NextProject project={getNextProject(project.slug)} />
      <CtaBand />
    </>
  );
}
