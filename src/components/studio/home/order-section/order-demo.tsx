"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { prefersStill } from "@/lib/studio/motion/curves";
import { StudioButton } from "../../ui/studio-button";
import { Title } from "../../ui/typography";
import { useHomeMotion } from "../home-experience";

/** Milliseconds after the click. The dot's flight in order-dot.ts keeps the same time. */
const TIMELINE = [
  { step: 2, at: 1080 },
  { step: 3, at: 2560 },
  { step: 4, at: 3050 },
];
const DONE = 4;

const CARD = "rounded-card border border-line bg-surface p-[18px] mid:absolute mid:p-6";
const ROW = "relative flex min-h-[52px] items-center justify-between gap-3 border-b border-line";
/** A point without size: where the dot lands. */
const LANDING = "absolute size-0";

export function OrderDemo() {
  const motion = useHomeMotion();
  const [step, setStep] = useState(0);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const place = () => {
    if (!motion.current?.startOrder()) return;
    if (prefersStill()) {
      setStep(DONE);
      return;
    }
    setStep(1);
    timers.current = TIMELINE.map(({ step: next, at }) =>
      window.setTimeout(() => setStep(next), at)
    );
  };

  const messageSent = step >= 2;
  const status = step === DONE ? "Confirmed" : step === 3 ? "New" : "Waiting";
  const label = step === 0 ? "Place order" : step === DONE ? "Order again" : "Order placed";

  return (
    <div className="relative flex flex-col gap-5 mid:block mid:h-[430px]">
      <svg
        aria-hidden="true"
        viewBox="0 0 1312 470"
        preserveAspectRatio="none"
        className="absolute inset-0 hidden size-full overflow-visible mid:block"
      >
        <path
          d="M438 360C520 380 500 40 570 128M852 128C920 20 920 250 950 176"
          strokeWidth="2"
          strokeDasharray="1 9"
          strokeLinecap="round"
          className="fill-none stroke-green"
        />
      </svg>

      <div className={cn(CARD, "flex flex-col mid:top-9 mid:left-0 mid:h-[356px] mid:w-[36%]")}>
        <p className="text-small text-quiet">Your café website</p>
        <Title as="h3" className="mt-1.5 mb-3.5">
          Your order
        </Title>
        <div className={ROW}>
          <span>1 berry waffle</span>
          <span>$8</span>
        </div>
        <div className={ROW}>
          <span>1 cold coffee</span>
          <span>$5</span>
        </div>
        <StudioButton onClick={place} className="mt-[18px] w-full text-left mid:mt-auto">
          {label}
          <span data-m="order-web" className={cn(LANDING, "top-[26px] right-[26px]")} />
        </StudioButton>
      </div>

      <div className="relative flex min-h-[216px] flex-col overflow-hidden rounded-[30px] border-8 border-stone bg-surface mid:absolute mid:top-0 mid:left-[42.6%] mid:h-[430px] mid:w-[min(296px,27%)] mid:rounded-[36px]">
        <p className="border-b border-line px-5 pt-[18px] pb-3.5 font-medium">WhatsApp</p>
        <div className="relative flex-1 bg-ivory">
          <p className={cn("absolute top-6 left-5 text-quiet", messageSent && "invisible")}>
            No orders yet
          </p>
          <div
            className={cn(
              "relative mx-4 my-5 bg-lime py-3.5 pr-12 pl-4 transition-[clip-path,visibility] duration-[340ms] ease-settle",
              messageSent
                ? "visible [clip-path:inset(0_round_4px_20px_20px_20px)]"
                : "invisible [clip-path:inset(0_100%_100%_0_round_20px)]"
            )}
          >
            <b>New order 1042</b>
            <br />1 berry waffle
            <br />1 cold coffee
            <span data-m="order-phone" className={cn(LANDING, "top-7 right-[26px]")} />
          </div>
        </div>
      </div>

      <div className={cn(CARD, "mid:top-[84px] mid:right-0 mid:h-[264px] mid:w-[28%]")}>
        <p className="text-small text-quiet">Admin panel</p>
        <Title as="h3" className="mt-1.5 mb-2.5">
          Today
        </Title>
        <div className={cn(ROW, "pl-[34px]")}>
          <span data-m="order-admin" className={cn(LANDING, "top-[26px] left-[11px]")} />
          <b>1042</b>
          <span
            className={cn(
              "rounded-full px-3 py-[5px] text-small transition-colors duration-[160ms]",
              step === DONE ? "bg-lime" : "bg-stone"
            )}
          >
            {status}
          </span>
        </div>
        <div className={cn(ROW, "border-0 pl-[34px] text-quiet")}>
          <span>1041</span>
          <span>Packed</span>
        </div>
      </div>
      <p role="status" className="sr-only">
        {step === DONE && "Order 1042 reached WhatsApp and is confirmed in the admin panel."}
      </p>
    </div>
  );
}
