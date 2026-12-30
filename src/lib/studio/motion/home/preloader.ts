import { drop, easeInOut, hump, lasting, mix } from "../curves";
import { spotOnScreen, type Spot } from "../dom";
import type { HomeElements } from "./elements";

/** The preloader's timeline in milliseconds. */
export const PRELOADER_MS = 1760;

const MARK = { left: 30, width: 3132, top: 760, height: 776, dotX: 2140.5, dotY: -625, dotR: 66 };

type Mark = { unit: number; x: number; y: number; w: number; h: number };

function markBox(W: number, H: number): Mark {
  const w = W * (W <= 760 ? 0.76 : 0.62);
  const unit = w / MARK.width;
  const h = MARK.height * unit;
  // Room for the dot after the last letter keeps the pair centred.
  return { unit, w, h, x: (W - w * 1.035) / 2, y: (H - h) / 2 };
}

/** Letters fall, sheets lift, and the wordmark shrinks into its place in the nav. */
export function drawPreloader({ one, all }: HomeElements, time: number, navMark: Element) {
  const mark = markBox(window.innerWidth, one.preloader.offsetHeight);
  const svg = one["preloader-mark"];
  svg.style.width = `${mark.w}px`;
  svg.style.left = `${mark.x}px`;
  svg.style.top = `${mark.y}px`;

  const above = (mark.y + mark.h) / mark.unit + 200;
  all["preloader-letter"].forEach((letter, i) => {
    const left = drop(lasting(time, i * 44, 620));
    letter.setAttribute("transform", `translate(0 ${(-left * above).toFixed(1)})`);
  });
  one["preloader-dot"].setAttribute("opacity", time >= 780 ? "1" : "0");

  const sheets = all["preloader-sheet"];
  sheets.forEach((sheet, i) => {
    const lift = easeInOut(lasting(time, 1130 + (sheets.length - 1 - i) * 70, 490));
    sheet.style.transform = `translateY(${(-104 * lift).toFixed(2)}%)`;
  });

  const nav = navMark.getBoundingClientRect();
  const end = nav.width / mark.w;
  const scale = Math.pow(end, easeInOut(lasting(time, 1130, 560)));
  const done = (1 - scale) / (1 - end);
  svg.style.transform = `translate(${(nav.left - mark.x) * done}px, ${(nav.top - mark.y) * done}px) scale(${scale})`;
}

/** The dot lands on the "i", hops to the end of the word, then flies to the headline. */
export function preloaderDot(time: number, H: number, stop: Element) {
  const mark = markBox(window.innerWidth, H);
  const toX = (value: number) => mark.x + (value - MARK.left) * mark.unit;
  const toY = (value: number) => mark.y + (value + MARK.top) * mark.unit;
  const d = MARK.dotR * 2 * mark.unit;
  const end = { x: MARK.left + MARK.width + 112, y: -MARK.dotR };

  const fall = lasting(time, 420, 330);
  const hop = lasting(time, 780, 320);
  let spot: Spot;
  if (hop <= 0) {
    const landing = toY(MARK.dotY);
    spot = { x: toX(MARK.dotX), y: landing - (1 - fall * fall) * (landing + 80), d };
  } else {
    spot = {
      x: toX(mix(MARK.dotX, end.x, hop)),
      y: toY(mix(MARK.dotY, end.y, hop * hop) - hump(hop) * 330),
      d,
    };
  }

  const fly = easeInOut(lasting(time, 1150, 600));
  if (fly > 0) {
    const target = spotOnScreen(stop);
    spot = {
      x: mix(spot.x, target.x, fly),
      y: mix(spot.y, target.y, fly) - hump(fly) * H * 0.08,
      d: mix(spot.d, target.d, fly),
    };
  }
  const squash = hump(lasting(time, 720, 90)) * 0.7 + hump(lasting(time, 1080, 120));
  return { spot, squash };
}
