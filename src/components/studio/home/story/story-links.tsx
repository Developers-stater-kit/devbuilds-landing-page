"use client";

import { STORY_STOPS } from "@/lib/studio/motion/home/progress";
import { useHomeMotion } from "../home-experience";

/** Lets keyboard users reach every part of the pinned story. Appears when focused. */
export function StoryLinks() {
  const motion = useHomeMotion();
  return (
    <nav
      aria-label="Homepage sections"
      className="theme-ivory sr-only z-50 flex gap-2 rounded-full p-2 shadow-lg focus-within:not-sr-only focus-within:fixed focus-within:bottom-5 focus-within:left-5 focus-within:flex focus-within:p-2"
    >
      {STORY_STOPS.map(({ name, at }) => (
        <button
          key={name}
          type="button"
          onClick={() => motion.current?.scrollToScreen(at)}
          className="min-h-11 rounded-full px-4 text-small font-medium"
        >
          {name}
        </button>
      ))}
    </nav>
  );
}
