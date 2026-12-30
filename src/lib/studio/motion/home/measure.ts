import { boxIn, spotIn, type Box, type Spot } from "../dom";
import { cafeLayouts, type Place } from "./cafe-layouts";
import type { HomeElements } from "./elements";

/** Sizes that only change on load, resize or a new service order. */
export type Measures = {
  W: number;
  H: number;
  mobile: boolean;
  heroHeight: number;
  trackTop: number;
  slot: Box;
  frame: Box;
  /** The picture in the first service card, and how much smaller it is than the project frame. */
  picture: Box & { scale: number };
  cards: Box[];
  cardDot: Spot;
  stopSimpler: Spot;
  stopStandard: Spot;
  workStops: Spot[];
  cafeArea: Box;
  cafe: Place[][];
};

export const cardPicture = (card: HTMLElement) =>
  card.querySelector<HTMLElement>("[data-card-picture]")!;
export const cardDot = (card: HTMLElement) => card.querySelector<HTMLElement>("[data-card-dot]")!;

const IMAGE = { w: 1600, h: 1000 };

export function measureHome({ one, all }: HomeElements): Measures {
  const { stage } = one;
  const W = stage.offsetWidth;
  const H = stage.offsetHeight;
  const mobile = W <= 760;

  // The small picture in the sentence has the shape of the screen it grows into.
  one.slot.style.width = `${(one.slot.offsetHeight * W) / H}px`;
  const heroHeight = one.hero.offsetHeight;
  one.hero.style.top = `${Math.min(0, H - heroHeight)}px`;

  const frame = boxIn(one["work-frame"], stage);
  const areaLeft = Math.max(W * 0.36, 460);

  return {
    W,
    H,
    mobile,
    heroHeight,
    trackTop: one.track.getBoundingClientRect().top + window.scrollY,
    slot: boxIn(one.slot, stage),
    frame,
    picture: fitPicture(all.card[0], frame, stage),
    cards: all.card.map((card) => boxIn(card, stage)),
    cardDot: spotIn(cardDot(all.card[0]), stage),
    stopSimpler: spotIn(one["stop-simpler"], stage),
    stopStandard: spotIn(one["stop-standard"], stage),
    workStops: all["work-stop"].map((stop) => spotIn(stop, stage)),
    cafeArea: mobile
      ? { x: 20, y: 190, w: W - 40, h: H - 308 }
      : { x: areaLeft, y: 104, w: W - areaLeft - 64, h: H - 140 },
    cafe: cafeLayouts(mobile),
  };
}

/** Crops the card picture exactly like the project screen that shrinks into it. */
export function fitPicture(card: HTMLElement, frame: Box, stage: HTMLElement) {
  const holder = cardPicture(card);
  const box = boxIn(holder, stage);
  const scale = Math.max(box.w / frame.w, box.h / frame.h);
  const size = scale * Math.max(frame.w / IMAGE.w, frame.h / IMAGE.h);
  const image = holder.querySelector("img");
  if (image) {
    const w = IMAGE.w * size;
    const h = IMAGE.h * size;
    image.style.cssText = `position:absolute;max-width:none;width:${w}px;height:${h}px;left:${(box.w - w) / 2}px;top:${(box.h - h) / 2}px`;
  }
  return { ...box, scale };
}
