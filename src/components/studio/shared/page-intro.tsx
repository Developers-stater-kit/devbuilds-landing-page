import React from "react";
import type { BandTheme } from "@/lib/studio/types";
import { Band, SplitEnd } from "../ui/band";
import { Display } from "../ui/typography";

interface PageIntroProps {
  title: React.ReactNode;
  children: React.ReactNode;
  theme?: BandTheme;
}

/** The first band of an inner page. */
export function PageIntro({ title, children, theme = "forest" }: PageIntroProps) {
  return (
    <Band theme={theme} first>
      <SplitEnd>
        <Display as="h1">{title}</Display>
        <p data-enter className="text-quiet">{children}</p>
      </SplitEnd>
    </Band>
  );
}
