"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { EASE, prefersStill } from "@/lib/studio/motion/curves";
import { EnquiryForm } from "../contact/enquiry-form";
import { getCallDays, type EnquiryMode } from "../contact/enquiry-schema";
import { CloseButton } from "../ui/close-button";
import { Highlight, Title } from "../ui/typography";

const openClip = () => `inset(0px 0px 0px ${window.innerWidth <= 760 ? 0 : 44}% round 0px)`;

/** The shape of the button that was pressed. */
function buttonClip(button: HTMLElement) {
  const { top, right, bottom, left } = button.getBoundingClientRect();
  return `inset(${top}px ${window.innerWidth - right}px ${window.innerHeight - bottom}px ${left}px round 28px)`;
}

interface EnquirySheetProps {
  mode: EnquiryMode;
  opener: HTMLElement;
  onClosed: () => void;
}

/** The enquiry form, growing out of the button that asked for it. */
export function EnquirySheet({ mode, opener, onClosed }: EnquirySheetProps) {
  const sheet = useRef<HTMLDivElement>(null);
  const from = useRef("");
  const closing = useRef(false);
  const [callDays] = useState(() => getCallDays());

  const close = useCallback(async () => {
    if (closing.current || !sheet.current) return;
    closing.current = true;
    if (!prefersStill()) {
      await sheet.current.animate([{ clipPath: openClip() }, { clipPath: from.current }], {
        duration: 440,
        easing: EASE.swing,
        fill: "forwards",
      }).finished;
    }
    onClosed();
  }, [onClosed]);

  useLayoutEffect(() => {
    const element = sheet.current;
    if (!element) return;
    from.current = buttonClip(opener);
    element.style.clipPath = openClip();
    if (!prefersStill()) {
      element.animate([{ clipPath: from.current }, { clipPath: openClip() }], {
        duration: 620,
        easing: EASE.swing,
      });
    }
    element.querySelector<HTMLElement>("[data-close]")?.focus({ preventScroll: true });
  }, [opener]);

  useEffect(() => {
    const behind = document.querySelectorAll("#studio-page, #studio-header");
    behind.forEach((element) => element.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => event.key === "Escape" && void close();
    const onPointer = (event: PointerEvent) => {
      if (!sheet.current?.contains(event.target as Node)) void close();
    };
    const onResize = () => {
      if (sheet.current) sheet.current.style.clipPath = openClip();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("resize", onResize);
    return () => {
      behind.forEach((element) => element.removeAttribute("inert"));
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("resize", onResize);
      if (opener.offsetWidth) opener.focus({ preventScroll: true });
    };
  }, [close, opener]);

  return (
    <div
      ref={sheet}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-sheet-title"
      className="theme-forest fixed inset-0 z-60 bg-forest-raised"
    >
      <div className="absolute inset-y-0 right-0 w-full overflow-y-auto overscroll-contain px-gutter pt-5 pb-10 mid:w-[56%] mid:pt-10 mid:pb-12">
        <div className="mb-7 flex items-start justify-between gap-5">
          <Title id="enquiry-sheet-title">
            {mode === "call" ? "Book a" : "Start a"}{" "}
            <Highlight>{mode === "call" ? "call" : "project"}</Highlight>
          </Title>
          <CloseButton data-close aria-label="Close form" onClick={() => void close()} />
        </div>
        <EnquiryForm initialMode={mode} callDays={callDays} />
      </div>
    </div>
  );
}
