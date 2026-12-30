import { mix } from "./curves";

export type Box = { x: number; y: number; w: number; h: number };
/** Centre and diameter of the travelling dot. */
export type Spot = { x: number; y: number; d: number };

export const px = (value: number) => `${value.toFixed(2)}px`;

export const mixSpot = (a: Spot, b: Spot, t: number): Spot => ({
  x: mix(a.x, b.x, t),
  y: mix(a.y, b.y, t),
  d: mix(a.d, b.d, t),
});

/** Place inside `ancestor`, ignoring transforms. */
export function boxIn(element: HTMLElement, ancestor: HTMLElement): Box {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = element;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y, w: element.offsetWidth, h: element.offsetHeight };
}

export function spotIn(element: HTMLElement, ancestor: HTMLElement): Spot {
  const { x, y, w, h } = boxIn(element, ancestor);
  return { x: x + w / 2, y: y + h / 2, d: w };
}

/** Where the element is on screen right now, transforms included. */
export function spotOnScreen(element: Element): Spot {
  const { left, top, width, height } = element.getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2, d: width };
}

/** Transform for a 100px dot whose centre sits on the layer's top left corner. */
export const dotTransform = ({ x, y, d }: Spot, wide = 1, tall = 1) =>
  `translate(${px(x)}, ${px(y)}) scale(${((d / 100) * wide).toFixed(5)}, ${((d / 100) * tall).toFixed(5)})`;

type StyleName = "transform" | "clipPath" | "opacity" | "visibility" | "width" | "height"
  | "left" | "top" | "borderRadius" | "pointerEvents" | "background";

/** Writes a style only when it changed, so a frame touches few elements. */
export class StyleWriter {
  private written = new Map<HTMLElement, Partial<Record<StyleName, string>>>();

  set(element: HTMLElement, name: StyleName, value: string) {
    const styles = this.written.get(element) ?? {};
    if (styles[name] === value) return;
    styles[name] = value;
    this.written.set(element, styles);
    element.style[name] = value;
  }

  show(element: HTMLElement, visible: boolean) {
    this.set(element, "visibility", visible ? "inherit" : "hidden");
  }
}
