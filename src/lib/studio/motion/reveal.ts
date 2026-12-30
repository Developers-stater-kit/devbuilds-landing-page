import { EASE, prefersStill } from "./curves";

const REVEALED =
  "main h2, main li, main details, main [data-row], main [data-view]:not([data-row])";
const NOT_REVEALED = "[data-home], [data-founders], form, [data-first]";
const NEIGHBOUR_MS = 60;

/** Content below the first screen rises once as it is reached. Without scripts it simply shows. */
export function revealOnScroll() {
  if (prefersStill()) return () => {};

  const waiting = new Map<Element, Animation>();
  document.querySelectorAll(REVEALED).forEach((element) => {
    if (element.closest(NOT_REVEALED)) return;
    if (element.getBoundingClientRect().top <= window.innerHeight) return;
    const animation = element.animate(
      [
        { transform: "translateY(56px)", opacity: 0 },
        { transform: "none", opacity: 1 },
      ],
      { duration: 700, easing: EASE.settle, fill: "backwards" }
    );
    animation.pause();
    waiting.set(element, animation);
  });

  let last = 0;
  let neighbour = 0;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        const now = performance.now();
        neighbour = now - last < NEIGHBOUR_MS ? neighbour + 1 : 0;
        last = now;
        const animation = waiting.get(target);
        animation?.effect?.updateTiming({ delay: Math.min(neighbour, 5) * NEIGHBOUR_MS });
        animation?.play();
      }
    },
    // Everything above the screen counts as reached, so jumping past never leaves a gap.
    { rootMargin: "1000000px 0px -6% 0px" }
  );
  waiting.forEach((_, element) => observer.observe(element));

  // Keyboard focus must never land on something still hidden.
  const onFocus = (event: FocusEvent) => {
    waiting.forEach((animation, element) => {
      if (element.contains(event.target as Node)) animation.finish();
    });
  };
  document.addEventListener("focusin", onFocus);

  return () => {
    observer.disconnect();
    document.removeEventListener("focusin", onFocus);
    waiting.forEach((animation) => animation.cancel());
  };
}
