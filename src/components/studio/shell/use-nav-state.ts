"use client";

import { useEffect, useState } from "react";
import { BAND_EVENT } from "@/lib/studio/motion/home/signals";
import type { BandTheme } from "@/lib/studio/types";

const NAV_MIDDLE = 40;
const COMPACT_AFTER = 40;

/** The theme of a page's first band, so the nav is right before any script runs. */
function firstTheme(pathname: string): BandTheme {
  if (pathname === "/contact") return "lime";
  if (pathname.startsWith("/work/")) return "ivory";
  return "forest";
}

/** The nav takes the colours of the band behind it and shrinks after a little scroll. */
export function useNavState(pathname: string) {
  const [state, setState] = useState({
    pathname,
    theme: firstTheme(pathname),
    compact: false,
  });

  useEffect(() => {
    let frame = 0;

    const read = () => {
      frame = 0;
      const bands = document.querySelectorAll<HTMLElement>("[data-band]");
      let theme = firstTheme(pathname);
      for (const band of bands) {
        const { top, bottom } = band.getBoundingClientRect();
        if (top <= NAV_MIDDLE && bottom > NAV_MIDDLE) theme = band.dataset.band as BandTheme;
      }
      const compact = window.scrollY > COMPACT_AFTER;
      setState((previous) =>
        previous.pathname === pathname &&
        previous.theme === theme &&
        previous.compact === compact
          ? previous
          : { pathname, theme, compact }
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener(BAND_EVENT, schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener(BAND_EVENT, schedule);
    };
  }, [pathname]);

  return state.pathname === pathname
    ? state
    : { pathname, theme: firstTheme(pathname), compact: false };
}
