import { easeInOut, range } from "../curves";
import type { BandTheme } from "../../types";

/** Length of the pinned story in screen heights; the track is one screen longer. */
export const STORY_LENGTH = 12.9;

/** Finished screens to jump to, for keyboard users and section links. */
export const STORY_STOPS = [
  { name: "Work", at: 2 },
  { name: "Services", at: 5.7 },
  { name: "Process", at: 7.4 },
  { name: "Founders", at: 11 },
  { name: "Contact", at: STORY_LENGTH },
];

/** Every section transition as 0 to 1, worked out once per frame from the scroll position. */
export function storyProgress(p: number) {
  const toServices = range(p, 4.1, 5.3);
  const toProcess = range(p, 6, 7.2);
  const toFounders = range(p, 9.6, 10.7);

  // Café stages: each change runs from 0.35 before to 0.15 after its boundary.
  const stageTime = range(p, 7.2, 9.6) * 6;
  let stage = 0;
  for (let i = 1; i < 6; i += 1) stage += easeInOut(range(stageTime, i - 0.35, i + 0.15));
  const stageFrom = Math.min(5, Math.floor(stage));

  return {
    p,
    toWork: range(p, 0.5, 1.8),
    turns: [1, easeInOut(range(p, 2.2, 2.7)), easeInOut(range(p, 3.2, 3.7))],
    toServices,
    fall: easeInOut(range(toServices, 0, 0.36)),
    fly: easeInOut(range(toServices, 0.3, 0.86)),
    servicesOn: p > 4.1 && p < 7.2,
    toProcess,
    stage,
    stageFrom,
    stageTo: Math.min(5, stageFrom + 1),
    stageMix: stage - stageFrom,
    stageShown: Math.min(5, Math.floor(stageTime + 0.12)),
    toFounders,
    grow: easeInOut(range(toFounders, 0, 0.42)),
    pull: easeInOut(range(toFounders, 0.45, 1)),
    cafeOn: p > 6 && toFounders < 1,
    toContact: range(p, 11.3, 12.3),
  };
}

export type StoryProgress = ReturnType<typeof storyProgress>;

/** With reduced motion the story steps between finished screens. */
export function finishedScreen(p: number) {
  if (p < 1.2) return 0.45;
  if (p < 2.45) return 2;
  if (p < 3.45) return 3;
  if (p < 4.7) return 3.95;
  if (p < 6.6) return 5.7;
  if (p < 9.9) {
    const stage = Math.max(0, Math.min(5, Math.floor((p - 7.2) / 0.4)));
    return 7.2 + (stage + 0.5) * 0.4;
  }
  return p < 11.8 ? 11 : STORY_LENGTH;
}

/** Colours of the nav over the pinned screen. */
export function storyTheme(p: number): BandTheme {
  if (p < 1.72) return "ivory";
  if (p < 4.22) return "forest";
  if (p < 6.6) return "ivory";
  if (p < 9.92) return "stone";
  if (p < 10.32) return "ivory";
  return p < 12.1 ? "forest" : "lime";
}
