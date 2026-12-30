import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/studio/types";

interface ProjectShotProps {
  project: Project;
  screen?: "desktop" | "phone";
  className?: string;
  decorative?: boolean;
  priority?: boolean;
  /** This image can fly into the case study cover. */
  flight?: boolean;
  /** This image follows the pointer in lists. */
  preview?: boolean;
}

/** Fills its box, so the parent or className sets the shape. */
export function ProjectShot({
  project,
  screen = "desktop",
  className,
  decorative = false,
  priority = false,
  flight = false,
  preview = false,
}: ProjectShotProps) {
  const phone = screen === "phone";
  return (
    <Image
      src={phone ? project.phoneImage : project.desktopImage}
      alt={decorative ? "" : `${project.name}, project placeholder`}
      width={phone ? 780 : 1600}
      height={phone ? 1560 : 1000}
      priority={priority}
      data-preview-image={preview ? project.slug : undefined}
      data-flight-image={flight ? project.slug : undefined}
      className={cn("block size-full object-cover", className)}
    />
  );
}
