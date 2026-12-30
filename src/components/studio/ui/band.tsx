import React from "react";
import { cn } from "@/lib/utils";
import type { BandTheme } from "@/lib/studio/types";

const THEME_CLASS: Record<BandTheme, string> = {
  forest: "theme-forest",
  ivory: "theme-ivory",
  stone: "theme-stone",
  lime: "theme-lime",
};

interface BandProps extends React.ComponentProps<"section"> {
  theme: BandTheme;
  /** The first band of a page leaves room for the fixed nav. */
  first?: boolean;
  innerClassName?: string;
}

/** A full-width section in one theme. `data-band` tells the nav which colours to take. */
export function Band({
  theme,
  first = false,
  className,
  innerClassName,
  children,
  ...props
}: BandProps) {
  return (
    <section
      data-band={theme}
      data-first={first || undefined}
      className={cn(
        THEME_CLASS[theme],
        "relative px-gutter py-18 mid:py-26",
        first && "pt-28 mid:pt-37",
        className
      )}
      {...props}
    >
      <div className={cn("mx-auto max-w-[1312px]", innerClassName)}>{children}</div>
    </section>
  );
}

/** Narrow heading on the left, content on the right. */
export function SplitStart({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("grid items-start gap-x-16 gap-y-8 mid:grid-cols-[5fr_7fr]", className)}
      {...props}
    />
  );
}

/** Wide heading on the left, short text aligned to its last line. */
export function SplitEnd({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("grid items-end gap-x-16 gap-y-10 mid:grid-cols-[7fr_5fr]", className)}
      {...props}
    />
  );
}
