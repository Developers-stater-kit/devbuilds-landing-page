import { easeInOut, hump, mix, range } from "../curves";
import { mixSpot, type Spot } from "../dom";
import { openingWindow } from "./draw-work";
import type { Measures } from "./measure";
import type { StoryProgress } from "./progress";

const LIME = "#c6df9b";
const GREEN = "#78966b";
const FOREST = "#19251f";

export type DrawnDot = { spot: Spot; color: string };

/** Where the dot rests on the café object that matters most in a stage. */
function cafeSpot({ cafe, cafeArea: area, mobile }: Measures, stage: number): Spot {
  const object = stage === 3 ? 3 : stage === 5 ? 5 : 0;
  const [x, y, w, h] = cafe[stage][object];
  const down = stage < 2 ? 0.07 * (mobile ? 0.7 : 1) : h - 0.06;
  return {
    x: area.x + (x + w - 0.05) * area.w,
    y: area.y + (y + down) * area.h,
    d: mobile ? 16 : 22,
  };
}

/** The one travelling dot inside the pinned story. Before 0.5 it belongs to the order demo. */
export function storyDot(m: Measures, story: StoryProgress): DrawnDot | null {
  const { p } = story;
  if (p < 0.5 || story.toContact > 0) return null;
  if (p < 1.8) return introToWork(m, story);
  if (p < 4.1) return betweenProjects(m, story);
  if (p < 6) {
    const t = easeInOut(range(story.toServices, 0.2, 0.86));
    const spot = mixSpot(m.workStops[2], { ...m.cardDot, d: m.mobile ? 14 : 18 }, t);
    return { spot, color: story.fall < 0.4 || t > 0.9 ? LIME : GREEN };
  }
  return story.toFounders <= 0 ? throughCafe(m, story) : toFounders(m, story);
}

function introToWork(m: Measures, { toWork }: StoryProgress): DrawnDot {
  const { x, y, scale, pushed } = openingWindow(m, toWork);
  const t = easeInOut(range(toWork, 0.35, 0.96));
  const from = { ...m.stopSimpler, y: m.stopSimpler.y + Math.min(pushed, m.H * 0.3) };
  const spot = mixSpot(from, m.workStops[0], t);
  const onForest =
    spot.x > x && spot.x < x + scale * m.W && spot.y > y && spot.y < y + scale * m.H;
  return { spot, color: onForest ? LIME : GREEN };
}

function betweenProjects(m: Measures, { turns }: StoryProgress): DrawnDot {
  const second = turns[2] > 0;
  const t = second ? turns[2] : turns[1];
  const spot = mixSpot(m.workStops[second ? 1 : 0], m.workStops[second ? 2 : 1], t);
  return { spot: { ...spot, y: spot.y - hump(t) * 60 }, color: LIME };
}

function throughCafe(m: Measures, story: StoryProgress): DrawnDot {
  const { stageFrom, stageTo, stageMix } = story;
  const t = easeInOut(range(story.toProcess, 0.1, 0.85));
  const target = mixSpot(cafeSpot(m, stageFrom), cafeSpot(m, stageTo), stageMix);
  const spot = mixSpot(m.cardDot, target, t);
  const onLimeScreen = stageFrom === 4 && stageMix < 0.5;
  return {
    spot: { ...spot, y: spot.y - hump(stageMix) * 30 },
    color: t < 0.1 ? LIME : onLimeScreen ? FOREST : GREEN,
  };
}

function toFounders(m: Measures, { toFounders: progress, grow, pull }: StoryProgress): DrawnDot {
  const { W, H, stopStandard: stop } = m;
  if (pull <= 0) {
    return { spot: mixSpot(cafeSpot(m, 5), { x: W - 14, y: H / 2, d: 28 }, grow), color: GREEN };
  }
  const t = easeInOut(range(progress, 0.5, 0.95));
  return {
    spot: {
      x: Math.max(W * (1 - pull * 1.3), stop.x),
      y: mix(H / 2, stop.y, t),
      d: mix(28, stop.d, t),
    },
    color: pull > 0.02 ? LIME : GREEN,
  };
}
