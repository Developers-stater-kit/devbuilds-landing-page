"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { FOUNDERS } from "@/lib/studio/founders";
import { Title } from "../ui/typography";

/** One panel is open at a time. Hover, focus or tap opens another. */
export function FounderPanels({ className }: { className?: string }) {
  const [open, setOpen] = useState(0);
  const id = useId();

  return (
    <div
      data-founders
      className={cn("flex h-[600px] flex-col gap-2 mid:h-[520px] mid:flex-row mid:gap-3", className)}
    >
      {FOUNDERS.map((founder, index) => {
        const isOpen = open === index;
        return (
          <article
            key={founder.name}
            data-m="founder"
            onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(index)}
            className={cn(
              "relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-card bg-surface transition-[flex-grow] duration-[560ms] ease-swing",
              isOpen ? "grow-[2.9] mid:grow-[2.2]" : "grow"
            )}
          >
            <span
              aria-hidden="true"
              className="absolute -top-[16%] -right-[12%] aspect-square w-[74%] rounded-full bg-forest-line/60"
            />
            <span className="absolute top-5 right-[22px] text-small text-quiet">
              Portrait to come
            </span>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`${id}-${index}`}
              onClick={() => setOpen(index)}
              onFocus={() => setOpen(index)}
              className="absolute inset-0 rounded-card text-left focus-visible:-outline-offset-4"
            >
              <Title
                as="h3"
                className={cn(
                  "absolute bottom-3.5 left-[18px] transition-transform duration-[420ms] ease-settle mid:bottom-[22px] mid:left-6 mid:max-w-[6em]",
                  isOpen && "-translate-y-[146px] mid:-translate-y-[138px]"
                )}
              >
                {founder.name}
              </Title>
            </button>
            <div
              id={`${id}-${index}`}
              className={cn(
                "absolute bottom-3 left-[18px] w-[440px] max-w-[calc(100%-36px)] transition-[clip-path,visibility] duration-[420ms] ease-settle mid:bottom-[18px] mid:left-6 mid:max-w-[calc(100%-48px)]",
                isOpen
                  ? "[visibility:inherit] delay-[160ms] [clip-path:inset(0)]"
                  : "invisible [clip-path:inset(100%_0_0_0)]"
              )}
            >
              <b>{founder.role}</b>
              <p className="text-quiet">{founder.bio}</p>
              <p className="mt-2.5 flex gap-3 text-small text-quiet">
                {founder.links.map((link) => (
                  <span key={link}>{link}</span>
                ))}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
