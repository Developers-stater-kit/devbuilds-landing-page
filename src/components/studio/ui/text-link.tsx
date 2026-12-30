import Link from "next/link";
import React from "react";
import { cn } from "@/lib/utils";

/** A 1px underline; a 2px line draws over it from the left. */
export function TextLink({ className, ...props }: React.ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "relative inline-block min-w-11 py-[11px] font-medium",
        "before:absolute before:inset-x-0 before:bottom-[9px] before:h-px before:bg-current before:content-['']",
        "after:absolute after:inset-x-0 after:bottom-[9px] after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:content-['']",
        "after:transition-transform after:duration-[360ms] after:ease-settle hover:after:scale-x-100",
        className
      )}
      {...props}
    />
  );
}

/** For navigation lists: the line only appears on hover or for the current page. */
export function NavLink({ className, ...props }: React.ComponentProps<typeof Link>) {
  return (
    <TextLink
      className={cn("before:hidden aria-[current]:after:scale-x-100", className)}
      {...props}
    />
  );
}
