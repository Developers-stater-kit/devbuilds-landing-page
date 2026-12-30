import Link from "next/link";
import type { Project } from "@/lib/studio/types";
import { DetailList } from "../shared/detail-list";
import { ProjectShot } from "../shared/project-shot";
import { Band, SplitEnd } from "../ui/band";
import { StudioTag } from "../ui/tag";
import { TextLink } from "../ui/text-link";
import { Display, Highlight, Stop, Title } from "../ui/typography";

export function CaseStory({ project }: { project: Project }) {
  const details = [
    { title: "The problem", text: project.problem },
    { title: "Our approach", text: project.approach },
    { title: "What it includes", text: project.includes },
    { title: "Technology", text: project.technology },
    { title: "Outcome", text: project.outcome },
  ];

  return (
    <>
      <div data-band="ivory" className="theme-ivory pt-18 mid:pt-22">
        <div data-case-cover className="h-[44svh] overflow-hidden mid:h-[52svh]">
          <ProjectShot project={project} priority />
        </div>
      </div>
      <Band theme="ivory">
        <TextLink data-enter href="/work">
          All work
        </TextLink>
        <SplitEnd className="mt-3">
          <Display as="h1">
            {project.name}
            <Stop />
          </Display>
          <div data-enter>
            <StudioTag>{project.label} project</StudioTag>
            <p className="mt-4">{project.summary}</p>
          </div>
        </SplitEnd>
        <div className="mt-14">
          <DetailList items={details} />
        </div>
      </Band>
    </>
  );
}

export function CaseScreens({ project }: { project: Project }) {
  return (
    <Band theme="forest">
      <div className="grid grid-cols-[3fr_1fr] items-end gap-3 mid:gap-6">
        <figure className="aspect-[1.6] overflow-hidden rounded-card">
          <ProjectShot project={project} />
        </figure>
        <figure className="aspect-[0.5] overflow-hidden rounded-card">
          <ProjectShot project={project} screen="phone" />
        </figure>
      </div>
      <p className="mt-[18px] text-small text-quiet">
        Placeholders. Real screenshots go here at 1600 × 1000 and 780 × 1560.
      </p>
    </Band>
  );
}

export function NextProject({ project }: { project: Project }) {
  return (
    <Band theme="stone" data-flight>
      <SplitEnd className="mb-7">
        <Title>
          Next: <Highlight data-flight-name={project.slug}>{project.name}</Highlight>
        </Title>
        <p className="text-quiet">
          {project.label}. {project.type}
        </p>
      </SplitEnd>
      <Link
        href={`/work/${project.slug}`}
        aria-label={`View project: ${project.name}`}
        data-view
        className="block aspect-[2.2] overflow-hidden rounded-card outline outline-line"
      >
        <ProjectShot project={project} decorative flight />
      </Link>
    </Band>
  );
}
