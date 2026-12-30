import Link from "next/link";
import React from "react";
import { cn } from "@/lib/utils";

/** A full-width list row whose dot grows on hover. Used in lists of pages. */
export function RowLink({ className, children, ...props }: React.ComponentProps<typeof Link>) {
  return (
    <Link
      data-row
      className={cn(
        "group/row grid w-full grid-cols-[1fr_24px] items-center gap-x-10 gap-y-2 border-t border-line py-[22px]",
        "transition-[padding] duration-[320ms] ease-settle last:border-b hover:pl-6 active:pl-6",
        className
      )}
      {...props}
    >
      {children}
      <i
        aria-hidden="true"
        className="col-start-[-2] row-start-1 size-3.5 rounded-full bg-dot transition-transform duration-[320ms] ease-settle group-hover/row:scale-[1.8]"
      />
    </Link>
  );
}
