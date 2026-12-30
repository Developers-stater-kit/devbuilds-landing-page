"use client";

import React, { useEffect, useRef, useState } from "react";
import { SERVICES } from "@/lib/studio/services";
import { PillToggle } from "../../ui/pill-toggle";
import { Highlight, NoWrap, Title } from "../../ui/typography";
import { useHomeMotion } from "../home-experience";
import { StoryLayer } from "../story/story-layer";
import { ServiceCard } from "./service-card";
import { BOARD_SIZE, SERVICE_TABS } from "./service-layouts";

/** Cards take 560ms to change places; a little more to be sure they have landed. */
const MOVE_MS = 620;

/**
 * Title and tabs, then `children`, then the cards: the cards fold over the Process
 * layer, so it has to lie between them.
 */
export function ServiceCards({ children }: { children: React.ReactNode }) {
  const motion = useHomeMotion();
  const [tab, setTab] = useState(0);
  const [moving, setMoving] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const pick = (next: number) => {
    if (next === tab) return;
    setTab(next);
    setMoving(true);
    motion.current?.setCardsMoving(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setMoving(false);
      motion.current?.setCardsMoving(false);
    }, MOVE_MS);
  };

  return (
    <>
      <StoryLayer name="services">
        <Title
          data-m="services-title"
          className="absolute top-[82px] left-gutter whitespace-nowrap mid:top-[86px]"
        >
          Where are you{" "}
          <NoWrap>
            <Highlight>stuck</Highlight>?
          </NoWrap>
        </Title>
        <div
          data-m="services-tabs"
          role="group"
          aria-label="Show services for"
          className="absolute top-[142px] left-gutter flex gap-1.5 mid:top-[156px] mid:gap-2"
        >
          {SERVICE_TABS.map((item, index) => (
            <PillToggle key={item.name} pressed={tab === index} onClick={() => pick(index)}>
              {item.name}
            </PillToggle>
          ))}
        </div>
      </StoryLayer>
      {children}
      <div
        data-moving={moving || undefined}
        className="theme-ivory pointer-events-none absolute inset-x-gutter top-[206px] bottom-[18px] bg-transparent [--gap:8px] mid:top-[226px] mid:bottom-9 mid:[--gap:12px]"
      >
        {SERVICES.slice(0, BOARD_SIZE).map((service, index) => (
          <ServiceCard key={service.slug} service={service} index={index} tab={tab} />
        ))}
      </div>
    </>
  );
}
