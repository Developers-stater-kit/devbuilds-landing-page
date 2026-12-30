import { EASE, easeInOut, hump, mix } from "./curves";
import { dotTransform, mixSpot, spotIn, spotOnScreen, type Spot } from "./dom";

const FOREST = "#19251f";
const HOLD_MS = 190;

export const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

type SheetsOptions = {
  /** The fixed layer holding three [data-sheet], [data-sheet-name] and [data-sheet-dot]. */
  layer: HTMLElement;
  page: HTMLElement;
  back: boolean;
  /** Changes the page underneath and resolves once the new one is on screen. */
  changePage: () => Promise<void>;
};

const part = (layer: HTMLElement, name: string) =>
  layer.querySelector<HTMLElement>(`[data-${name}]`)!;

/** Three sheets cover the old page, show the new page's name, and lift off the new page. */
export async function runPageSheets({ layer, page, back, changePage }: SheetsOptions) {
  const direction = back ? -1 : 1;
  const H = window.innerHeight;
  const sheets = Array.from(layer.querySelectorAll<HTMLElement>("[data-sheet]"));
  const name = part(layer, "sheet-name");
  const nameStop = part(layer, "sheet-stop");
  const dot = part(layer, "sheet-dot");
  const running: Animation[] = [];
  const animate = (element: Element, frames: Keyframe[], options: KeyframeAnimationOptions) => {
    const animation = element.animate(frames, { fill: "both", ...options });
    running.push(animation);
    return animation;
  };

  document.documentElement.dataset.changingPage = "";
  layer.style.visibility = "visible";
  try {
    const leaving = animate(
      page,
      [{ transform: "none" }, { transform: `translateY(${-direction * H * 0.14}px)` }],
      { duration: 520, easing: EASE.sheetIn }
    );
    const covering = sheets.map((sheet, i) =>
      animate(
        sheet,
        [{ transform: `translateY(${direction * 112}%)` }, { transform: "none" }],
        { duration: 440, delay: i * 55, easing: EASE.sheetIn }
      )
    );
    animate(name, [{ transform: "translateY(125%)" }, { transform: "none" }], {
      duration: 420,
      delay: 260,
      easing: EASE.settle,
    });
    const rest = spotIn(nameStop, layer);
    animate(dot, dropIn(rest), { duration: 420, delay: 330 });

    await Promise.all(covering.map((animation) => animation.finished));
    await changePage();
    leaving.cancel();
    await wait(HOLD_MS);

    const landing = flyToHeadline(rest, H);
    animate(dot, landing.frames, { duration: 640, easing: "linear" });
    settleFirstScreen(direction);
    const lifting = [...sheets].reverse().map((sheet, i) =>
      animate(
        sheet,
        [{ transform: "none" }, { transform: `translateY(${-direction * 112}%)` }],
        { duration: 540, delay: i * 60, easing: EASE.sheetOut }
      )
    );
    await Promise.all(lifting.map((animation) => animation.finished));
    landing.stop?.removeAttribute("data-landing");
  } finally {
    layer.style.visibility = "hidden";
    running.forEach((animation) => animation.cancel());
    delete document.documentElement.dataset.changingPage;
  }
}

/** With reduced motion: one short fade over, one short fade away. */
export async function fadePage(layer: HTMLElement, changePage: () => Promise<void>) {
  const fade = (from: number, to: number) =>
    layer.animate([{ opacity: from }, { opacity: to }], { duration: 100, fill: "forwards" });
  layer.style.visibility = "visible";
  const over = fade(0, 1);
  try {
    await over.finished;
    await changePage();
    const away = fade(1, 0);
    await away.finished;
    away.cancel();
  } finally {
    over.cancel();
    layer.style.visibility = "hidden";
  }
}

function dropIn(rest: Spot): Keyframe[] {
  const squashed = { ...rest, y: rest.y + rest.d * 0.14 };
  return [
    { transform: dotTransform({ ...rest, y: -80 }), easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" },
    { transform: dotTransform(rest), offset: 0.62, easing: "ease-out" },
    { transform: dotTransform(squashed, 1.3, 0.7), offset: 0.78, easing: "ease-out" },
    { transform: dotTransform(rest) },
  ];
}

/** The dot leaves the name and becomes the full stop of the new headline. */
function flyToHeadline(from: Spot, H: number) {
  const stop = Array.from(document.querySelectorAll<HTMLElement>("main h1 [data-stop]")).at(-1);
  const to = stop ? spotOnScreen(stop) : { x: window.innerWidth / 2, y: -60, d: 20 };
  const color = stop ? getComputedStyle(stop).backgroundColor : FOREST;
  stop?.setAttribute("data-landing", "");

  const frames = Array.from({ length: 11 }, (_, i): Keyframe => {
    const t = easeInOut(i / 10);
    const spot = mixSpot(from, to, t);
    return {
      transform: dotTransform({ ...spot, y: mix(from.y, to.y, t) - hump(t) * H * 0.07 }),
      backgroundColor: i < 4 ? FOREST : color,
    };
  });
  return { frames, stop };
}

function settleFirstScreen(direction: number) {
  document.querySelectorAll("main [data-enter]").forEach((element, i) =>
    element.animate(
      [
        { transform: `translateY(${direction * 90}px)`, opacity: 0 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 620, delay: 120 + i * 70, easing: EASE.settle, fill: "backwards" }
    )
  );
}
