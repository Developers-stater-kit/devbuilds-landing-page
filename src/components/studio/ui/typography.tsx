import React from "react";
import { cn } from "@/lib/utils";

type HeadingProps = React.ComponentProps<"h2"> & { as?: "h1" | "h2" | "h3" | "p" };

export function Display({ as: Tag = "h2", className, ...props }: HeadingProps) {
  return (
    <Tag
      className={cn("font-display text-display tracking-[-0.02em] text-balance", className)}
      {...props}
    />
  );
}

export function Title({ as: Tag = "h2", className, ...props }: HeadingProps) {
  return (
    <Tag className={cn("font-display text-title tracking-[-0.02em]", className)} {...props} />
  );
}

/** One or two words of a headline, never a whole line. */
export function Highlight({ className, ...props }: React.ComponentProps<"em">) {
  return <em className={cn("text-highlight italic", className)} {...props} />;
}

/**
 * The round dot that ends a headline. Wrap it with the last word in <NoWrap>
 * so it never falls onto its own line.
 */
export function Stop({
  name,
  landing,
}: {
  /** Name for the homepage motion. */
  name?: string;
  /** Keeps the place empty: the travelling dot itself lands here and is the full stop. */
  landing?: string;
}) {
  return (
    <>
      <span
        data-stop
        data-m={landing ?? name}
        aria-hidden="true"
        className={cn(
          "ml-[0.05em] inline-block size-[0.18em] rounded-full",
          !landing && "bg-dot"
        )}
      />
      <span className="sr-only">.</span>
    </>
  );
}

export function NoWrap({ children }: { children: React.ReactNode }) {
  return <span className="whitespace-nowrap">{children}</span>;
}
