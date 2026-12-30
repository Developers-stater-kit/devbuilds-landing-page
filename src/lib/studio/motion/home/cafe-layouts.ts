/** Places of the six café objects, as fractions of the stage area: x, y, width, height, degrees. */
export type Place = [number, number, number, number, number];

type Corner = [number, number, number];
type Rect = [number, number, number, number];

const MESS: Corner[] = [[0.02, 0.06, -7], [0.38, 0, 4], [0.68, 0.16, -4], [0.1, 0.42, 5], [0.62, 0.56, 8], [0.28, 0.74, -6]];
const MESS_MOBILE: Corner[] = [[0, 0.03, -6], [0.48, 0.1, 5], [0.04, 0.34, 4], [0.46, 0.42, -5], [0.02, 0.66, -4], [0.48, 0.76, 6]];

const SCREEN: Rect[] = [
  [0.04, 0.08, 0.56, 0.42], [0.04, 0.54, 0.27, 0.4], [0.63, 0.08, 0.33, 0.26],
  [0.63, 0.38, 0.33, 0.26], [0.33, 0.54, 0.27, 0.4], [0.63, 0.68, 0.33, 0.26],
];
const SCREEN_MOBILE: Rect[] = [
  [0.05, 0.05, 0.9, 0.24], [0.05, 0.32, 0.43, 0.29], [0.52, 0.32, 0.43, 0.13],
  [0.52, 0.48, 0.43, 0.13], [0.05, 0.64, 0.43, 0.31], [0.52, 0.64, 0.43, 0.31],
];
const EVOLVED: Rect[] = [
  [0.04, 0.08, 0.56, 0.34], [0.04, 0.46, 0.27, 0.48], [0.63, 0.08, 0.33, 0.15],
  [0.63, 0.27, 0.33, 0.15], [0.33, 0.46, 0.27, 0.48], [0.63, 0.46, 0.33, 0.48],
];
const EVOLVED_MOBILE: Rect[] = [
  [0.05, 0.05, 0.9, 0.17], [0.05, 0.25, 0.43, 0.24], [0.52, 0.25, 0.43, 0.11],
  [0.52, 0.38, 0.43, 0.11], [0.05, 0.52, 0.9, 0.18], [0.05, 0.73, 0.9, 0.22],
];

const straight = (rects: Rect[]): Place[] => rects.map((rect) => [...rect, 0]);

/** One list of places per stage: Discover, Define, Design, Develop, Launch, Evolve. */
export function cafeLayouts(mobile: boolean): Place[][] {
  const mess = (mobile ? MESS_MOBILE : MESS).map(
    ([x, y, turn]): Place => [x, y, mobile ? 0.5 : 0.31, 0.17, turn]
  );
  const list = mess.map((_, i): Place =>
    mobile
      ? [0, i * 0.167, 1, 0.15, 0]
      : [(i % 2) * 0.51, Math.floor(i / 2) * 0.33 + 0.02, 0.49, 0.29, 0]
  );
  const screen = straight(mobile ? SCREEN_MOBILE : SCREEN);
  return [mess, list, screen, screen, screen, straight(mobile ? EVOLVED_MOBILE : EVOLVED)];
}
