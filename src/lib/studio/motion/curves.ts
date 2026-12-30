/** Movement curves from the design handoff. All take and return 0 to 1. */
export const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Progress of `value` from `start` to `end`. */
export const range = (value: number, start: number, end: number) =>
  clamp((value - start) / (end - start));

/** Progress of a movement that begins at `start` and lasts `duration`. */
export const lasting = (time: number, start: number, duration: number) =>
  clamp((time - start) / duration);

export const mix = (from: number, to: number, t: number) => from + (to - from) * t;

export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

/** Up and back down: arcs and squashes. */
export const hump = (t: number) => Math.sin(Math.PI * t);

/** Distance left to fall: speeds up, then a 3.5% and a 0.6% bounce. */
export const drop = (t: number) => {
  if (t < 0.5) return 1 - Math.pow(t / 0.5, 2);
  if (t < 0.82) return 0.035 * (1 - Math.pow((t - 0.66) / 0.16, 2));
  if (t < 1) return 0.006 * (1 - Math.pow((t - 0.91) / 0.09, 2));
  return 0;
};

/** CSS easings, matching the tokens in studio.css. */
export const EASE = {
  settle: "cubic-bezier(0.2, 0.8, 0.2, 1)",
  swing: "cubic-bezier(0.76, 0, 0.24, 1)",
  sheetIn: "cubic-bezier(0.7, 0, 0.2, 1)",
  sheetOut: "cubic-bezier(0.7, 0, 0.15, 1)",
};

export const prefersStill = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
