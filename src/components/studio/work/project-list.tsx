"use client";

import { useState } from "react";
import { PROJECTS } from "@/lib/studio/projects";
import { SERVICES } from "@/lib/studio/services";
import { ProjectShot } from "../shared/project-shot";
import { RowLink } from "../shared/row-link";
import { PillToggle } from "../ui/pill-toggle";
import { StudioButton } from "../ui/studio-button";
import { Highlight, NoWrap, Title } from "../ui/typography";

const ALL = "all";
// An audit always becomes a rebuild, so those projects sit under Websites.
const FILTERS = [
  { slug: ALL, name: "All" },
  ...SERVICES.filter((service) => service.slug !== "audit-and-rebuild"),
];

export function ProjectList() {
  const [filter, setFilter] = useState(ALL);
  const projects = PROJECTS.filter(
    (project) => filter === ALL || project.serviceSlugs.includes(filter)
  );

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap gap-2">
        {FILTERS.map(({ slug, name }) => (
          <PillToggle key={slug} pressed={filter === slug} onClick={() => setFilter(slug)}>
            {name}
          </PillToggle>
        ))}
      </div>
      <div aria-live="polite">
        {projects.map((project) => (
          <RowLink
            key={project.slug}
            href={`/work/${project.slug}`}
            data-view
            data-preview={project.slug}
            className="mid:grid-cols-[6fr_6fr_24px] max-mid:[&>i]:row-start-2"
          >
            <span className="col-span-2 aspect-[1.6] overflow-hidden rounded-media mid:hidden">
              <ProjectShot project={project} decorative flight />
            </span>
            <Title data-flight-name={project.slug}>{project.name}</Title>
            <span className="text-quiet max-mid:row-start-3">
              {project.label}. {project.type}
            </span>
          </RowLink>
        ))}
        {projects.length === 0 && (
          <div className="flex flex-col items-start gap-4 border-y border-line py-14">
            <Title as="p">
              Nothing here{" "}
              <NoWrap>
                <Highlight>yet</Highlight>.
              </NoWrap>
            </Title>
            <p className="text-quiet">There are finished concepts in the other groups.</p>
            <StudioButton onClick={() => setFilter(ALL)}>Show all work</StudioButton>
          </div>
        )}
      </div>
    </>
  );
}
