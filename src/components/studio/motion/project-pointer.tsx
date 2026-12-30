"use client";

import { useEffect, useRef } from "react";
import { PROJECTS } from "@/lib/studio/projects";
import { prefersStill } from "@/lib/studio/motion/curves";
import { ProjectShot } from "../shared/project-shot";

/**
 * Mouse only. A "View" circle follows the pointer over [data-view], and links with
 * data-preview="project-slug" also show that project's image.
 */
export function ProjectPointer() {
  const cursor = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const circle = cursor.current;
    const panel = preview.current;
    if (!circle || !panel || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    const at = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let on = false;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const step = prefersStill() ? 1 : 0.24;
      at.x += (target.x - at.x) * step;
      at.y += (target.y - at.y) * step;
      circle.style.transform = `translate(${at.x}px, ${at.y}px)`;
      panel.style.transform = `translate(${at.x - panel.offsetWidth / 2}px, ${at.y - panel.offsetHeight / 2}px)`;
      const left = Math.abs(target.x - at.x) + Math.abs(target.y - at.y);
      if (on && left > 0.3) frame = requestAnimationFrame(draw);
    };

    const show = (view: HTMLElement | null) => {
      const slug = view?.dataset.preview;
      if (view && !on) Object.assign(at, target);
      on = view !== null;
      circle.toggleAttribute("data-on", on);
      panel.toggleAttribute("data-on", Boolean(slug));
      if (slug) {
        panel.querySelectorAll<HTMLElement>("[data-preview-slide]").forEach((slide) =>
          slide.toggleAttribute("data-on", slide.dataset.previewSlide === slug)
        );
      }
      if (on && !frame) frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;
      show((event.target as Element).closest<HTMLElement>("[data-view]"));
    };
    const hide = () => show(null);
    const onDown = () => circle.toggleAttribute("data-down", true);
    const onUp = () => circle.toggleAttribute("data-down", false);

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("pointerleave", hide);
    window.addEventListener("scroll", hide, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("pointerleave", hide);
      window.removeEventListener("scroll", hide);
    };
  }, []);

  return (
    <>
      <div
        ref={preview}
        data-project-preview
        aria-hidden="true"
        className="project-preview pointer-events-none fixed top-0 left-0 z-24 aspect-[1.6] w-[min(34vw,460px)] overflow-hidden rounded-[20px] max-mid:hidden"
      >
        {PROJECTS.map((project) => (
          <div key={project.slug} data-preview-slide={project.slug} className="absolute inset-0">
            <ProjectShot project={project} decorative preview />
          </div>
        ))}
      </div>
      <div
        ref={cursor}
        aria-hidden="true"
        className="view-cursor pointer-events-none fixed -top-[52px] -left-[52px] z-37 size-[104px]"
      >
        <span className="flex size-full items-center justify-center rounded-full bg-ivory font-medium text-forest">
          View
        </span>
      </div>
    </>
  );
}
