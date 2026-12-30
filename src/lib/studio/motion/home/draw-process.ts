import { easeInOut, easeOut, hump, mix, range } from "../curves";
import { px, type StyleWriter } from "../dom";
import type { HomeElements } from "./elements";
import type { Measures } from "./measure";
import type { StoryProgress } from "./progress";

/** Title and tabs write themselves in, and wipe away when Process opens. */
export function drawServices({ one }: HomeElements, write: StyleWriter, story: StoryProgress) {
  write.show(one.services, story.servicesOn);
  if (!story.servicesOn) return;

  const leave = easeInOut(range(story.toProcess, 0, 0.35));
  const title = easeInOut(range(story.toServices, 0.5, 0.9));
  const tabs = easeOut(range(story.toServices, 0.65, 1));
  write.set(
    one["services-title"],
    "clipPath",
    `inset(-10% ${((1 - title) * 102 - 2).toFixed(2)}% ${(leave * 120 - 20).toFixed(2)}% -2%)`
  );
  write.set(
    one["services-tabs"],
    "clipPath",
    `inset(-4px -4px ${((1 - tabs + leave) * 108 - 8).toFixed(2)}% -4px)`
  );
  write.set(one["services-tabs"], "pointerEvents", leave > 0 ? "none" : "auto");
}

/** Each service card folds over like paper and lands as a scrap of the café's messy morning. */
export function drawCardsAndObjects(
  { all }: HomeElements,
  m: Measures,
  write: StyleWriter,
  story: StoryProgress
) {
  const { toServices, toProcess, servicesOn, cafeOn } = story;
  const { cafeArea: area } = m;

  all.card.forEach((card, i) => {
    const cell = m.cards[i];
    const object = all["cafe-object"][i];
    const turn = easeInOut(range(toProcess, 0.05 + i * 0.05, 0.7 + i * 0.05));
    const arrived =
      i === 0
        ? Number(toServices > 0.86)
        : easeOut(range(toServices, 0.3 + i * 0.06, 0.62 + i * 0.06));
    const cardOn = servicesOn && arrived > 0 && turn < 0.5;
    const objectOn = cafeOn && turn >= 0.5;
    write.show(card, cardOn);
    write.show(object, objectOn);
    if (!cardOn && !objectOn) return;

    const to = m.cafe[story.stageTo][i];
    const [left, top, width, height, tilt] = m.cafe[story.stageFrom][i].map((value, part) =>
      mix(value, to[part], story.stageMix)
    );
    const w = width * area.w;
    const h = height * area.h;
    const x = mix(cell.x + cell.w / 2, area.x + left * area.w + w / 2, turn);
    const y =
      mix(cell.y + cell.h / 2, area.y + top * area.h + h / 2, turn) - hump(turn) * m.H * 0.04;
    const fold = Math.abs(Math.cos(Math.PI * turn));
    const rotate = `rotate(${(tilt * turn).toFixed(2)}deg)`;

    if (cardOn) {
      const folding = `translate(${px(x - cell.x - cell.w / 2)}, ${px(y - cell.y - cell.h / 2)}) ${rotate} scale(${(fold * mix(1, w / cell.w, turn)).toFixed(4)}, ${mix(1, h / cell.h, turn).toFixed(4)})`;
      const rising = arrived < 1 ? `translateY(${px((1 - arrived) * m.H * 0.5)})` : "none";
      write.set(card, "transform", turn > 0 ? folding : rising);
      return;
    }
    const unfolding =
      turn < 1
        ? ` scale(${(fold * mix(cell.w / w, 1, turn)).toFixed(4)}, ${mix(cell.h / h, 1, turn).toFixed(4)})`
        : "";
    write.set(object, "width", px(w));
    write.set(object, "height", px(h));
    write.set(
      object,
      "transform",
      `translate(${px(x - w / 2)}, ${px(y - h / 2)}) ${rotate}${unfolding}`
    );
  });
}

/** Stone opens from the centre; the title, the steps and the screen frame follow. */
export function drawProcess(
  { one, all }: HomeElements,
  { cafeArea: area }: Measures,
  write: StyleWriter,
  { p, toProcess, stage, stageShown, grow, cafeOn }: StoryProgress
) {
  const visible = p > 6 && p < 10.7;
  write.show(one["process-back"], visible && grow < 1);
  write.show(one.process, visible && grow < 1);
  write.show(one["cafe-frame"], cafeOn && stage > 1);
  if (!visible) return;

  const closed = (1 - easeInOut(range(toProcess, 0.08, 0.6))) * 50;
  const title = easeInOut(range(toProcess, 0.4, 0.8));
  const steps = easeInOut(range(toProcess, 0.55, 0.95));
  write.set(
    one["process-back"],
    "clipPath",
    closed > 0 ? `inset(0 ${closed.toFixed(2)}%)` : "none"
  );
  write.set(
    one["process-title"],
    "clipPath",
    `inset(-10% -2% ${((1 - title) * 120 - 20).toFixed(2)}% -2%)`
  );
  write.set(one["process-steps"], "clipPath", `inset(${((1 - steps) * 100).toFixed(2)}% 0 0 0)`);

  if (one.cafe.dataset.stage !== String(stageShown)) {
    one.cafe.dataset.stage = String(stageShown);
    all.step.forEach((step, i) => step.toggleAttribute("data-current", i === stageShown));
  }

  const frame = one["cafe-frame"];
  const opened = range(stage, 1, 2);
  write.set(frame, "left", px(area.x));
  write.set(frame, "top", px(area.y));
  write.set(frame, "width", px(area.w));
  write.set(frame, "height", px(area.h));
  write.set(
    frame,
    "clipPath",
    opened < 1 ? `inset(${((1 - opened) * 50).toFixed(2)}% 0 round 24px)` : "none"
  );
  write.set(frame, "borderRadius", px(24 * (1 - grow)));
}
