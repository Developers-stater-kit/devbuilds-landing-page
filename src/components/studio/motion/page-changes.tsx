"use client";

import { usePathname, useRouter } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { getPageName, isGoingBack } from "@/lib/studio/page-names";
import { prefersStill } from "@/lib/studio/motion/curves";
import { fadePage, runPageSheets } from "@/lib/studio/motion/page-sheets";
import { findFlightStart, flyToCase } from "@/lib/studio/motion/project-flight";
import { revealOnScroll } from "@/lib/studio/motion/reveal";
import { PageSheets } from "./page-sheets-layer";

/** A slow server must not leave the visitor behind the sheets. */
const LONGEST_WAIT_MS = 8000;

const isPlainClick = (event: React.MouseEvent) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

interface PageChangesProps {
  children: React.ReactNode;
  /** Returns true when it handled the click itself, such as opening the form sheet. */
  onLink: (link: HTMLAnchorElement, url: URL) => boolean;
}

/**
 * Runs the sheets or the project flight around route changes. It listens for clicks on
 * ordinary links, so every link stays a real address and works without scripts.
 */
export function PageChanges({ children, onLink }: PageChangesProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [name, setName] = useState("");
  const layer = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const arrived = useRef<(() => void) | null>(null);

  useEffect(() => {
    arrived.current?.();
    arrived.current = null;
    // Leaving the homepage in the middle of its preloader.
    if (pathname !== "/") delete document.documentElement.dataset.intro;
    return revealOnScroll();
  }, [pathname]);

  const changePage = useCallback(
    async (href: string) => {
      await new Promise<void>((resolve) => {
        arrived.current = resolve;
        setTimeout(resolve, LONGEST_WAIT_MS);
        router.push(href);
      });
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("studio-main")?.focus({ preventScroll: true });
      // Two frames: one to lay the new page out, one for its own motion to measure.
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
    },
    [router]
  );

  const go = async (link: HTMLAnchorElement, url: URL) => {
    const page = document.getElementById("studio-page");
    if (!layer.current || !page) return;
    const href = url.pathname + url.search + url.hash;
    const change = () => changePage(href);
    const slug = url.pathname.match(/^\/work\/([^/]+)$/)?.[1];
    const flight = slug ? findFlightStart(link, slug) : null;

    busy.current = true;
    try {
      if (flight) {
        await flyToCase(flight, page, change);
        return;
      }
      // The name has to be on the sheet before its full stop is measured.
      flushSync(() => setName(getPageName(url.pathname) ?? ""));
      if (prefersStill()) await fadePage(layer.current, change);
      else {
        const back = isGoingBack(pathname, url.pathname);
        await runPageSheets({ layer: layer.current, page, back, changePage: change });
      }
    } finally {
      busy.current = false;
    }
  };

  const onClickCapture = (event: React.MouseEvent) => {
    const link = (event.target as Element).closest("a");
    if (!link || link.target || !isPlainClick(event)) return;
    const url = new URL(link.href);
    if (url.origin !== window.location.origin) return;
    if (busy.current || onLink(link, url)) {
      event.preventDefault();
      return;
    }
    if (url.pathname === pathname) {
      if (url.search || url.hash) return;
      event.preventDefault();
      const far = window.scrollY > window.innerHeight * 3;
      window.scrollTo({ top: 0, behavior: far || prefersStill() ? "instant" : "smooth" });
      return;
    }
    if (!getPageName(url.pathname)) return;
    event.preventDefault();
    void go(link, url);
  };

  return (
    <div onClickCapture={onClickCapture}>
      {children}
      <PageSheets ref={layer} name={name} />
    </div>
  );
}
