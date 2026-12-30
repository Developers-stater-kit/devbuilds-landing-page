import { easeOut, lasting, prefersStill, range } from "../curves";
import { StyleWriter, dotTransform, px, spotOnScreen, type Spot } from "../dom";
import { drawContact, drawFounders } from "./draw-founders";
import { drawCardsAndObjects, drawProcess, drawServices } from "./draw-process";
import { drawIntro, drawWork } from "./draw-work";
import { findHomeElements, type HomeElements } from "./elements";
import { cardDot, fitPicture, measureHome, type Measures } from "./measure";
import { ORDER_MS, orderDot } from "./order-dot";
import { PRELOADER_MS, drawPreloader, preloaderDot } from "./preloader";
import { finishedScreen, storyProgress, storyTheme } from "./progress";
import { BAND_EVENT, createSignals } from "./signals";
import { storyDot } from "./story-dot";

/** How far each hero screen drifts with scroll (share) and pointer (px). */
const DRIFT = [
  [0.02, 4], [0.08, 13], [0.06, 9], [0.13, 18], [0.1, 14], [0.04, 10],
];
const LIME = "#c6df9b";

/**
 * One loop draws the whole homepage from the scroll position. It writes styles straight
 * to elements and stops when nothing is moving.
 */
export class HomeMotion {
  private signals = createSignals();
  private elements: HomeElements;
  private write = new StyleWriter();
  private m: Measures;
  private still = prefersStill();
  private frame = 0;
  private last = 0;
  private smooth = window.scrollY;
  private pointer = { x: 0, target: 0 };
  private introStart: number | null = null;
  private lastScreen: number | null = null;
  private resize: ResizeObserver;
  private motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  private stopped = false;

  constructor(root: HTMLElement) {
    this.elements = findHomeElements(root);
    this.m = measureHome(this.elements);
    this.startIntro();

    window.addEventListener("scroll", this.wake, { passive: true });
    window.addEventListener("pointermove", this.onPointer, { passive: true });
    this.motionQuery.addEventListener("change", this.onMotionChange);
    this.resize = new ResizeObserver(() => this.remeasure());
    this.resize.observe(this.elements.one.stage);
    this.resize.observe(this.elements.one.hero);
    this.resize.observe(this.elements.one.panel);
    document.fonts.ready.then(() => !this.stopped && this.remeasure());
    this.draw(performance.now());
    this.wake();
  }

  destroy() {
    this.stopped = true;
    cancelAnimationFrame(this.frame);
    window.removeEventListener("scroll", this.wake);
    window.removeEventListener("pointermove", this.onPointer);
    this.motionQuery.removeEventListener("change", this.onMotionChange);
    this.resize.disconnect();
  }

  /** Runs the loop until everything has settled. */
  wake = () => {
    if (this.frame || this.stopped) return;
    this.frame = requestAnimationFrame((now) => {
      this.frame = 0;
      if (this.draw(now)) this.wake();
    });
  };

  remeasure() {
    this.m = measureHome(this.elements);
    this.smooth = window.scrollY;
    this.draw(performance.now());
    this.wake();
  }

  /** Sends the dot through the order demo. Returns false while an order is still on its way. */
  startOrder() {
    if (this.signals.orderStartedAt !== null) return false;
    this.signals.orderDone = this.still;
    this.signals.orderStartedAt = this.still ? null : performance.now();
    this.wake();
    return true;
  }

  /** Follows the service cards while they change places, then measures them again. */
  setCardsMoving(moving: boolean) {
    this.signals.cardsMoving = moving;
    if (moving) this.wake();
    else this.remeasure();
  }

  scrollToScreen(at: number) {
    window.scrollTo({ top: this.m.trackTop + at * this.m.H, behavior: "instant" });
  }

  private onPointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || this.still) return;
    this.pointer.target = (event.clientX / window.innerWidth) * 2 - 1;
    if (window.scrollY < this.m.heroHeight) this.wake();
  };

  private onMotionChange = () => {
    this.still = prefersStill();
    if (this.still) this.endIntro();
    this.wake();
  };

  /** The script in the root layout marks a first visit before anything is painted. */
  private startIntro() {
    if (!("intro" in document.documentElement.dataset)) return;
    const late = performance.now() > 5000;
    if (this.still || late || window.scrollY > 10) this.endIntro();
    else this.introStart = performance.now() + 40;
  }

  private endIntro() {
    this.introStart = null;
    delete document.documentElement.dataset.intro;
  }

  private follow(now: number) {
    const elapsed = Math.min(50, Math.max(1, now - this.last));
    this.last = now;
    const real = window.scrollY;
    this.smooth += (real - this.smooth) * (this.still ? 1 : 1 - Math.exp(-elapsed / 55));
    if (Math.abs(real - this.smooth) < 0.3) this.smooth = real;
    this.pointer.x += (this.pointer.target - this.pointer.x) * 0.07;
    return real !== this.smooth || Math.abs(this.pointer.target - this.pointer.x) > 0.002;
  }

  /** Draws one frame. Returns true while something still moves. */
  private draw(now: number): boolean {
    let moving = this.follow(now);
    const { one } = this.elements;

    const introTime = this.introStart === null ? PRELOADER_MS : Math.max(0, now - this.introStart);
    const intro = introTime < PRELOADER_MS;
    if (!intro && this.introStart !== null) this.endIntro();
    this.write.show(one.stop, !intro);
    this.drawHero(introTime);

    if (intro) {
      const navMark = document.querySelector("[data-nav-mark] svg");
      if (navMark) drawPreloader(this.elements, introTime, navMark);
      const { spot, squash } = preloaderDot(introTime, one.preloader.offsetHeight, one.stop);
      this.drawDot(spot, LIME, squash);
      this.drawStory();
      return true;
    }

    const order = this.signals.orderStartedAt;
    if (order !== null) {
      moving = true;
      if (now - order > ORDER_MS) {
        this.signals.orderStartedAt = null;
        this.signals.orderDone = true;
      }
    }
    if (this.signals.cardsMoving) {
      moving = true;
      this.m.cardDot = { ...spotOnScreen(cardDot(this.elements.all.card[0])), d: 14 };
      this.m.picture = fitPicture(this.elements.all.card[0], this.m.frame, one.stage);
    }

    const story = this.drawStory();
    const dot = storyDot(this.m, story);
    if (dot) this.drawDot(dot.spot, dot.color, 0);
    else if (story.p < 0.5) {
      const { spot, color, squash, hidden } = orderDot(this.elements, this.m, this.signals, now, {
        smooth: this.smooth,
        real: window.scrollY,
        still: this.still,
      });
      if (hidden) this.write.show(one.dot, false);
      else this.drawDot(spot, color, squash);
    } else this.write.show(one.dot, false);
    return moving;
  }

  private drawHero(introTime: number) {
    const { one, all } = this.elements;
    const visible = this.smooth < this.m.heroHeight + 10;
    this.write.show(one.hero, visible);
    if (!visible) return;

    const rise = this.still ? 0 : 1 - easeOut(lasting(introTime, 1150, 610));
    all["hero-screen"].forEach((screen) => {
      const i = Number(screen.dataset.depth);
      const [scrollShare, pointerShare] = DRIFT[i];
      const x = this.still ? 0 : -this.pointer.x * pointerShare;
      const y = this.still ? 0 : -this.smooth * scrollShare * (this.m.mobile ? 0.6 : 1);
      this.write.set(
        screen,
        "transform",
        `translate3d(${px(x)}, ${px(y + rise * (90 + i * 60))}, 0)`
      );
    });
  }

  private drawStory() {
    const { elements, m, write } = this;
    const { stage } = elements.one;
    const real = (this.smooth - m.trackTop) / m.H;
    const p = this.still ? finishedScreen(real) : real;
    const story = storyProgress(p);

    if (this.still && this.lastScreen !== null && this.lastScreen !== p && real > -0.2) {
      stage.animate([{ opacity: 0 }, { opacity: 1 }], 200);
    }
    this.lastScreen = p;

    drawIntro(elements, m, write, story, this.still ? 1 : range(real, -0.75, 0.3));
    drawWork(elements, m, write, story);
    drawServices(elements, write, story);
    drawCardsAndObjects(elements, m, write, story);
    drawProcess(elements, m, write, story);
    drawFounders(elements, m, write, story);
    drawContact(elements, m, write, story);

    const theme = storyTheme(p);
    if (stage.dataset.band !== theme) {
      stage.dataset.band = theme;
      window.dispatchEvent(new Event(BAND_EVENT));
    }
    // Before the story is pinned, `real` keeps the order demo in charge of the dot.
    return this.still && real < -0.4 ? { ...story, p: real } : story;
  }

  private drawDot(spot: Spot, color: string, squash: number) {
    const { dot } = this.elements.one;
    this.write.show(dot, true);
    this.write.set(dot, "background", color);
    this.write.set(
      dot,
      "transform",
      dotTransform(
        { ...spot, y: spot.y + squash * spot.d * 0.16 },
        1 + squash * 0.34,
        1 - squash * 0.32
      )
    );
  }
}
