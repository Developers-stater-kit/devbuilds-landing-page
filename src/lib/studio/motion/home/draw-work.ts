import { easeInOut, easeOut, mix, range } from "../curves";
import { px, type StyleWriter } from "../dom";
import type { HomeElements } from "./elements";
import type { Measures } from "./measure";
import type { StoryProgress } from "./progress";

/** The part of the screen the small picture in the sentence has grown to. */
export function openingWindow(m: Measures, toWork: number) {
  const start = m.slot.h / m.H;
  const scale = Math.pow(start, 1 - easeInOut(toWork));
  const done = (1 - scale) / (1 - start);
  const x = m.slot.x * done;
  const y = m.slot.y * done;
  return { scale, x, y, pushed: y + scale * m.H - (m.slot.y + m.slot.h) };
}

/** 1. Words come up as the dot falls past; then the picture pushes the lines apart. */
export function drawIntro(
  { one, all }: HomeElements,
  m: Measures,
  write: StyleWriter,
  story: StoryProgress,
  reading: number
) {
  const visible = story.p < 1.8;
  write.show(one.intro, visible);
  if (!visible) return;

  all.word.forEach((word, i) => {
    const shown = easeOut(range(reading, 0.25 + i * 0.08, 0.55 + i * 0.08));
    write.set(word, "opacity", (0.1 + 0.9 * shown).toFixed(3));
    write.set(word, "transform", shown < 1 ? `translateY(${px((1 - shown) * 26)})` : "none");
  });
  const { x, y, pushed } = openingWindow(m, story.toWork);
  write.set(one["line-1"], "transform", `translateY(${px(y - m.slot.y)})`);
  write.set(one["line-2"], "transform", `translateX(${px(x - m.slot.x)})`);
  write.set(one["line-3"], "transform", `translateY(${px(pushed)})`);
}

/** 2. The projects open out of the sentence, turn over, and shrink into the first service card. */
export function drawWork(
  elements: HomeElements,
  m: Measures,
  write: StyleWriter,
  story: StoryProgress
) {
  const { one, all } = elements;
  const { p, toServices, turns } = story;
  const visible = p > -0.1 && toServices < 0.87;
  write.show(one.work, visible);
  if (!visible) return;

  if (toServices <= 0) {
    const { x, y, scale } = openingWindow(m, story.toWork);
    write.set(
      one.work,
      "transform",
      story.toWork >= 1 ? "none" : `translate(${px(x)}, ${px(y)}) scale(${scale.toFixed(5)})`
    );
    const covered = 1 - easeOut(range(p, -0.1, 0.3));
    write.set(
      one.work,
      "clipPath",
      covered > 0 ? `inset(0 ${(covered * 100).toFixed(2)}% 0 0)` : "none"
    );
  } else {
    shrinkIntoCard(one.work, m, write, story);
  }

  const phoneAway = 1 - easeOut(range(p, 1.6, 2)) + easeInOut(range(toServices, 0, 0.26));
  write.set(one["work-phone"], "transform", `translateY(${px(phoneAway * m.H * 0.75)})`);

  turns.forEach((turn, i) => {
    if (i > 0) {
      const phoneTurn = easeInOut(range(p, 1.3 + i, 1.75 + i));
      write.set(all["work-image"][i], "clipPath", wipeUp(turn));
      write.set(all["work-phone-image"][i], "clipPath", wipeUp(phoneTurn));
    }
    const leaving = i < 2 ? range(p, 2.2 + i, 2.44 + i) : 0;
    const entering = i > 0 ? range(p, 1.46 + i, 1.7 + i) : 1;
    const top = (easeInOut(leaving) * 120 - 10).toFixed(1);
    const bottom = ((1 - easeInOut(entering)) * 120 - 20).toFixed(1);
    write.set(all["work-name"][i], "clipPath", `inset(${top}% -30% ${bottom}% -5%)`);
    write.show(all["work-name"][i], entering > 0 && leaving < 1);
  });

  const current = p < 2.45 ? 0 : p < 3.45 ? 1 : 2;
  all["work-info"].forEach((info, i) => write.show(info, i === current));
}

const wipeUp = (shown: number) => `inset(${((1 - shown) * 100).toFixed(2)}% 0 0 0)`;

function shrinkIntoCard(
  work: HTMLElement,
  { W, H, mobile, frame, picture }: Measures,
  write: StyleWriter,
  { fall, fly }: StoryProgress
) {
  const scale = mix(1, picture.scale, fly);
  const fromX = frame.x + frame.w / 2;
  const fromY = frame.y + frame.h / 2;
  const x = mix(fromX, picture.x + picture.w / 2, fly) - fromX * scale;
  const y = mix(fromY, picture.y + picture.h / 2, fly) - fromY * scale;
  write.set(work, "transform", `translate(${px(x)}, ${px(y)}) scale(${scale.toFixed(5)})`);

  const w = mix(frame.w, picture.w / picture.scale, fly);
  const h = mix(frame.h, picture.h / picture.scale, fly);
  const corner = mix(mobile ? 18 : 24, (mobile ? 12 : 16) / picture.scale, fly);
  const sides = [fromY - h / 2, W - fromX - w / 2, H - fromY - h / 2, fromX - w / 2];
  const inset = sides.map((side) => px(side * fall)).join(" ");
  write.set(work, "clipPath", `inset(${inset} round ${px(corner * fall)})`);
}
