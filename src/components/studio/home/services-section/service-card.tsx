import Link from "next/link";
import { cn } from "@/lib/utils";
import { PROJECTS } from "@/lib/studio/projects";
import type { Service } from "@/lib/studio/types";
import { ProjectShot } from "../../shared/project-shot";
import { Title } from "../../ui/typography";
import { cellStyle } from "./service-layouts";

const TONES = [
  "bg-forest-raised text-ivory",
  "bg-lime text-forest",
  "bg-white text-forest",
  "bg-green text-forest",
  "bg-stone text-forest",
  "bg-white text-forest",
];

/** The third project closes Work, and its screen shrinks into the first card. */
const LAST_SHOWN = PROJECTS.slice(0, 3).at(-1);

export function ServiceCard({ service, index, tab }: { service: Service; index: number; tab: number }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      data-m="card"
      style={cellStyle(tab, index)}
      className={cn(
        "service-cell group/card pointer-events-auto invisible absolute flex flex-col justify-between gap-3 overflow-hidden rounded-card px-4 py-3.5 mid:px-[22px] mid:py-5",
        TONES[index % TONES.length]
      )}
    >
      {index === 0 && LAST_SHOWN && (
        <span
          data-card-picture
          className="relative -mx-1.5 -mt-1 min-h-0 flex-1 overflow-hidden rounded-[12px] mid:-mx-2.5 mid:-mt-2 mid:rounded-media"
        >
          <ProjectShot project={LAST_SHOWN} decorative priority />
        </span>
      )}
      <span className="hidden mid:block">{service.cardLine}</span>
      <span className="flex items-end justify-between gap-3">
        <Title as="h3" className="max-mid:leading-none">
          {service.name}
        </Title>
        <i
          data-card-dot
          aria-hidden="true"
          className="mb-2 size-3.5 flex-none rounded-full bg-current transition-transform duration-[320ms] ease-settle group-hover/card:scale-[1.9]"
        />
      </span>
    </Link>
  );
}
