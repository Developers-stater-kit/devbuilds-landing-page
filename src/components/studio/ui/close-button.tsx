import React from "react";
import { cn } from "@/lib/utils";

/** Two dots that become a cross. */
export function DotsIcon({ crossed }: { crossed: boolean }) {
  return ["first", "last"].map((dot) => (
    <i
      key={dot}
      aria-hidden="true"
      className={cn(
        "absolute top-1/2 left-1/2 rounded-full bg-current transition-all duration-[320ms] ease-settle",
        crossed ? "-mt-[1.5px] -ml-3.5 h-[3px] w-7" : "-mt-1 -ml-1 size-2",
        dot === "first" && (crossed ? "rotate-45" : "-translate-x-[7px]"),
        dot === "last" && (crossed ? "-rotate-45" : "translate-x-[7px]")
      )}
    />
  ));
}

export function CloseButton({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button type="button" className={cn("relative size-12 flex-none", className)} {...props}>
      <DotsIcon crossed />
    </button>
  );
}
