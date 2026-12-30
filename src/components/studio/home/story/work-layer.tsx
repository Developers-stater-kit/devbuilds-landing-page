import Link from "next/link";
import { PROJECTS } from "@/lib/studio/projects";
import { ProjectShot } from "../../shared/project-shot";
import { StudioButton } from "../../ui/studio-button";
import { StudioTag } from "../../ui/tag";
import { Display, NoWrap, Stop } from "../../ui/typography";
import { StoryLayer } from "./story-layer";

/** The story is timed for three projects. */
const SHOWN = PROJECTS.slice(0, 3);

export function WorkLayer() {
  return (
    <StoryLayer
      name="work"
      aria-label="Work"
      data-flight
      className="theme-forest origin-top-left overflow-hidden"
    >
      {SHOWN.map((project) => (
        <div
          key={project.slug}
          data-m="work-info"
          className="absolute top-[84px] left-gutter flex w-[calc(100vw-2*var(--gutter))] flex-col items-start gap-3 mid:top-[12svh] mid:w-[25vw] mid:gap-5"
        >
          <StudioTag>{project.label} project</StudioTag>
          <p>{project.summary}</p>
          <StudioButton asChild variant="secondary">
            <Link href={`/work/${project.slug}`} aria-label={`View project: ${project.name}`}>
              View project
            </Link>
          </StudioButton>
        </div>
      ))}

      <div
        data-m="work-frame"
        className="absolute inset-x-5 top-[250px] h-[36svh] overflow-hidden rounded-card bg-surface mid:top-[12svh] mid:right-16 mid:left-auto mid:h-[62svh] mid:w-[57vw]"
      >
        {SHOWN.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            data-m="work-image"
            data-view
            tabIndex={-1}
            aria-hidden="true"
            className="absolute inset-0"
          >
            <ProjectShot project={project} decorative priority flight />
          </Link>
        ))}
      </div>

      <div
        data-m="work-phone"
        aria-hidden="true"
        className="pointer-events-none absolute right-[34px] bottom-[15svh] aspect-[0.5] w-28 overflow-hidden rounded-[22px] border-5 border-forest-line bg-forest-raised mid:right-[92px] mid:bottom-[6svh] mid:w-[min(13vw,186px)] mid:rounded-[30px] mid:border-7"
      >
        {SHOWN.map((project) => (
          <span key={project.slug} data-m="work-phone-image" className="absolute inset-0">
            <ProjectShot project={project} screen="phone" decorative priority />
          </span>
        ))}
      </div>

      {SHOWN.map((project) => {
        const words = project.name.split(" ");
        const lastWord = words.pop();
        return (
          <Display
            key={project.slug}
            data-m="work-name"
            data-flight-name={project.slug}
            className="absolute bottom-[6svh] left-gutter whitespace-nowrap mid:bottom-[7svh]"
          >
            {words.join(" ")}{" "}
            <NoWrap>
              {lastWord}
              <Stop landing="work-stop" />
            </NoWrap>
          </Display>
        );
      })}
    </StoryLayer>
  );
}
