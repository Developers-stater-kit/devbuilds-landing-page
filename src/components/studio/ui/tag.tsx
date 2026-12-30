import React from "react";
import { cn } from "@/lib/utils";

export function StudioTag({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-block rounded-full bg-line px-2.5 py-1.5 text-small leading-none font-normal whitespace-nowrap text-ink",
        className
      )}
      {...props}
    />
  );
}
