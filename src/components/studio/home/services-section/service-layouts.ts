import type { CSSProperties } from "react";

/** One card: column, row, width, height on a 12 x 10 grid. */
type Cell = [number, number, number, number];
type Layout = { desktop: Cell[]; mobile: Cell[] };

/** Each tab gives the services that solve it the most room. */
export const SERVICE_TABS: { name: string; layout: Layout }[] = [
  {
    name: "Starting out",
    layout: {
      desktop: [[0, 0, 6, 6], [6, 0, 3, 6], [9, 0, 3, 6], [0, 6, 3, 4], [3, 6, 4, 4], [7, 6, 5, 4]],
      mobile: [[0, 0, 12, 4], [0, 4, 5, 2], [5, 4, 7, 2], [0, 6, 5, 2], [5, 6, 7, 2], [0, 8, 12, 2]],
    },
  },
  {
    name: "Too much by hand",
    layout: {
      desktop: [[9, 0, 3, 6], [5, 0, 4, 6], [0, 0, 5, 6], [0, 6, 3, 4], [3, 6, 4, 4], [7, 6, 5, 4]],
      mobile: [[0, 3, 7, 3], [7, 3, 5, 3], [0, 0, 12, 3], [0, 6, 5, 2], [5, 6, 7, 2], [0, 8, 12, 2]],
    },
  },
  {
    name: "Hard to find",
    layout: {
      desktop: [[9, 0, 3, 6], [5, 6, 3, 4], [8, 6, 4, 4], [0, 0, 5, 6], [0, 6, 5, 4], [5, 0, 4, 6]],
      mobile: [[0, 3, 7, 3], [7, 3, 5, 3], [5, 8, 7, 2], [0, 0, 12, 3], [0, 8, 5, 2], [0, 6, 12, 2]],
    },
  },
];

/** The board and the café story after it are drawn for exactly this many services. */
export const BOARD_SIZE = 6;

const along = (size: number, parts: number) => `calc((100% + var(--gap)) * ${size / parts})`;

const sides = ([column, row, width, height]: Cell, suffix: string) => ({
  [`--left${suffix}`]: along(column, 12),
  [`--top${suffix}`]: along(row, 10),
  [`--width${suffix}`]: `calc(${along(width, 12)} - var(--gap))`,
  [`--height${suffix}`]: `calc(${along(height, 10)} - var(--gap))`,
});

/** Read by .service-cell in studio-motion.css, so cards can glide between places. */
export function cellStyle(tab: number, index: number) {
  const { desktop, mobile } = SERVICE_TABS[tab].layout;
  return { ...sides(mobile[index], ""), ...sides(desktop[index], "-mid") } as CSSProperties;
}
