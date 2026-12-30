import { EASE, prefersStill } from "./curves";

const IMAGE = { w: 1600, h: 1000 };
const FLIGHT_MS = 720;

type Side = { left: number; top: number; right: number; bottom: number };

export type FlightStart = {
  source: string;
  box: DOMRect;
  name: { text: string; box: DOMRect; size: number; color: string } | null;
};

const isVisible = (element: HTMLElement) =>
  element.offsetWidth > 0 && getComputedStyle(element).visibility !== "hidden";

/** The project image the visitor can see for this link, or null when there is none. */
export function findFlightStart(link: HTMLElement, slug: string): FlightStart | null {
  const scope = link.closest("[data-flight]") ?? link;
  const image = [
    ...scope.querySelectorAll<HTMLImageElement>(`[data-flight-image="${slug}"]`),
    ...document.querySelectorAll<HTMLImageElement>(
      `[data-project-preview][data-on] [data-preview-image="${slug}"]`
    ),
  ].find(isVisible);
  if (!image) return null;

  const box = image.getBoundingClientRect();
  if (box.bottom < 0 || box.top > window.innerHeight) return null;
  const name = scope.querySelector<HTMLElement>(`[data-flight-name="${slug}"]`);
  return {
    source: image.currentSrc || image.src,
    box,
    name: name && {
      text: name.innerText.replace(/\.$/, "").trim(),
      box: name.getBoundingClientRect(),
      size: parseFloat(getComputedStyle(name).fontSize),
      color: getComputedStyle(name).color,
    },
  };
}

/** The clicked image grows into the case study cover while the new page rises behind it. */
export async function flyToCase(
  { source, box, name }: FlightStart,
  page: HTMLElement,
  changePage: () => Promise<void>
) {
  if (prefersStill()) return changePage();

  const flyer = document.createElement("div");
  flyer.setAttribute("aria-hidden", "true");
  flyer.style.cssText = `position:fixed;z-index:39;overflow:hidden;pointer-events:none;left:${box.left}px;top:${box.top}px;width:${box.width}px;height:${box.height}px;border-radius:20px`;
  const image = new Image();
  image.src = source;
  image.style.cssText = "display:block;width:100%;height:100%;object-fit:cover";
  flyer.append(image);
  document.body.append(flyer);
  const title = name && flyingName(name);

  let leaving: Animation | null = null;
  try {
    leaving = page.animate(
      [{ clipPath: "inset(0 0 0 0)" }, { clipPath: "inset(0 0 100vh 0)", opacity: 0 }],
      { duration: 240, easing: EASE.sheetIn, fill: "forwards" }
    );
    await Promise.all([leaving.finished, changePage()]);

    const cover = document.querySelector<HTMLElement>("[data-case-cover]");
    const heading = document.querySelector<HTMLElement>("main h1");
    if (!cover || !heading) return;
    const coverImage = cover.querySelector("img");
    if (coverImage) coverImage.style.visibility = "hidden";
    if (title) heading.style.opacity = "0";
    leaving.cancel();

    page.animate(
      [
        { clipPath: `inset(${window.innerHeight}px 0 0 0 round 44px)` },
        { clipPath: "inset(0 0 0 0 round 0px)" },
      ],
      { duration: 560, easing: EASE.sheetOut }
    );
    document.querySelectorAll("main [data-enter]").forEach((element, i) =>
      element.animate(
        [
          { transform: "translateY(70px)", opacity: 0 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 560, delay: 380 + i * 70, easing: EASE.settle, fill: "backwards" }
      )
    );
    if (title && name) moveName(title, name, heading);
    await growInto(flyer, image, box, cover.getBoundingClientRect()).finished;

    if (coverImage) coverImage.style.visibility = "";
    heading.style.opacity = "";
  } finally {
    leaving?.cancel();
    flyer.remove();
    title?.remove();
  }
}

/** Moves and clips one full-size image, so nothing is laid out again on the way. */
function growInto(flyer: HTMLElement, image: HTMLElement, from: DOMRect, to: DOMRect) {
  const cover = (box: DOMRect) => Math.max(box.width / IMAGE.w, box.height / IMAGE.h);
  const w = IMAGE.w * cover(to);
  const h = IMAGE.h * cover(to);
  const left = to.left + (to.width - w) / 2;
  const top = to.top + (to.height - h) / 2;
  const scale = cover(from) / cover(to);
  flyer.style.cssText += `;left:${left}px;top:${top}px;width:${w}px;height:${h}px;border-radius:0`;
  image.style.objectFit = "fill";

  const crop = (box: DOMRect, by: number): Side => {
    const x = (w - box.width / by) / 2;
    const y = (h - box.height / by) / 2;
    return { left: x, right: x, top: y, bottom: y };
  };
  const inset = (side: Side, corner: number) =>
    `inset(${side.top}px ${side.right}px ${side.bottom}px ${side.left}px round ${corner}px)`;
  const x = from.left + from.width / 2 - left - w / 2;
  const y = from.top + from.height / 2 - top - h / 2;

  return flyer.animate(
    [
      {
        transform: `translate(${x}px, ${y}px) scale(${scale})`,
        clipPath: inset(crop(from, scale), 20 / scale),
      },
      { transform: "none", clipPath: inset(crop(to, 1), 0) },
    ],
    { duration: FLIGHT_MS, easing: EASE.sheetOut, fill: "both" }
  );
}

function flyingName({ text, box, size, color }: NonNullable<FlightStart["name"]>) {
  const title = document.createElement("div");
  title.setAttribute("aria-hidden", "true");
  title.className =
    "fixed top-0 left-0 z-41 origin-top-left pointer-events-none whitespace-nowrap font-display text-display tracking-[-0.02em]";
  title.textContent = text;
  document.body.append(title);
  const scale = size / parseFloat(getComputedStyle(title).fontSize);
  title.style.color = color;
  title.style.transform = `translate(${box.left}px, ${box.top}px) scale(${scale})`;
  return title;
}

function moveName(
  title: HTMLElement,
  { color }: NonNullable<FlightStart["name"]>,
  heading: HTMLElement
) {
  const { left, top } = heading.getBoundingClientRect();
  const end = getComputedStyle(heading).color;
  title.animate(
    [
      { transform: title.style.transform, color },
      { color: end, offset: 0.3 },
      { transform: `translate(${left}px, ${top}px) scale(1)`, color: end },
    ],
    { duration: FLIGHT_MS, easing: EASE.sheetOut, fill: "both" }
  );
}
