/** Tells the nav that the colours behind it changed without a scroll event. */
export const BAND_EVENT = "studio:band";

/** What the page's own controls tell the motion. Changed in place, read every frame. */
export type HomeSignals = {
  orderStartedAt: number | null;
  orderDone: boolean;
  /** Service cards are changing places after a tab was pressed. */
  cardsMoving: boolean;
};

export const createSignals = (): HomeSignals => ({
  orderStartedAt: null,
  orderDone: false,
  cardsMoving: false,
});
