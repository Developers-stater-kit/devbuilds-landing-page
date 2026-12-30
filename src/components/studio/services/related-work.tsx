import Link from "next/link";
import type { Project } from "@/lib/studio/types";
import { ProjectShot } from "../shared/project-shot";
import { Band, SplitEnd } from "../ui/band";
import { Highlight, Title } from "../ui/typography";

export function RelatedWork({ project }: { project: Project }) {
  return (
    <Band theme="forest">
      <SplitEnd className="mb-8">
        <Title>
          Related <Highlight>work</Highlight>
        </Title>
        <p className="text-quiet">
          {project.label}. {project.summary}
        </p>
      </SplitEnd>
      <Link
        href={`/work/${project.slug}`}
        aria-label={`View project: ${project.name}`}
        data-view
        className="block aspect-[1.9] overflow-hidden rounded-card"
      >
        <ProjectShot project={project} decorative flight />
      </Link>
    </Band>
  );
}
