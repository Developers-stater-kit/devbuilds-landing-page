import { easeInOut, mix, range } from "../curves";
import { px, type StyleWriter } from "../dom";
import type { HomeElements } from "./elements";
import type { Measures } from "./measure";
import type { StoryProgress } from "./progress";

/** The finished café screen fills the view, then is pulled away to show the founders. */
export function drawFounders(
  { one, all }: HomeElements,
  { W, H, cafeArea: area }: Measures,
  write: StyleWriter,
  { p, grow, pull, cafeOn }: StoryProgress
) {
  const visible = grow >= 1 && p < 12.35;
  write.show(one.founders, visible);

  if (cafeOn) {
    const scale = Math.pow(Math.max(W / area.w, H / area.h) * 1.01, grow);
    const middleX = area.x + area.w / 2;
    const middleY = area.y + area.h / 2;
    const x = mix(middleX, W / 2, grow) - middleX * scale - pull * W * 1.3;
    const y = mix(middleY, H / 2, grow) - middleY * scale;
    write.set(
      one.cafe,
      "transform",
      grow > 0 ? `translate(${px(x)}, ${px(y)}) scale(${scale.toFixed(5)})` : "none"
    );
  }
  if (!visible) return;
  all.founder.forEach((panel, i) =>
    write.set(
      panel,
      "transform",
      pull < 1 ? `translateX(${px((1 - pull) * W * 0.06 * (i + 1))})` : "none"
    )
  );
}

/** The full stop of "standard" opens until lime is the whole screen. */
export function drawContact(
  { one }: HomeElements,
  { W, H, stopStandard: stop }: Measures,
  write: StyleWriter,
  { toContact }: StoryProgress
) {
  write.show(one.contact, toContact > 0);
  if (toContact <= 0) return;

  const farthest = Math.hypot(Math.max(stop.x, W - stop.x), Math.max(stop.y, H - stop.y)) + 4;
  const start = stop.d / 2;
  const radius = start * Math.pow(farthest / start, easeInOut(toContact));
  const title = easeInOut(range(toContact, 0.62, 0.96));
  const actions = easeInOut(range(toContact, 0.8, 1));
  write.set(
    one.contact,
    "clipPath",
    toContact < 1 ? `circle(${px(radius)} at ${px(stop.x)} ${px(stop.y)})` : "none"
  );
  write.set(
    one["contact-title"],
    "transform",
    title < 1 ? `translateY(${px((1 - title) * H * 0.12)})` : "none"
  );
  write.set(
    one["contact-title"],
    "clipPath",
    title < 1 ? `inset(-5% 0 ${((1 - title) * 115 - 15).toFixed(2)}% 0)` : "none"
  );
  write.set(
    one["contact-actions"],
    "clipPath",
    actions < 1 ? `inset(0 ${((1 - actions) * 100).toFixed(2)}% 0 0)` : "none"
  );
}
