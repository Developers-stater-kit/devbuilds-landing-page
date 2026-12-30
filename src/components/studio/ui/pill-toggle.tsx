import React from "react";
import { cn } from "@/lib/utils";

/** Tabs and filters: one of a group is pressed. */
export function PillToggle({
  pressed,
  className,
  ...props
}: React.ComponentProps<"button"> & { pressed: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        "min-h-[46px] rounded-full bg-line px-3 text-small font-medium whitespace-nowrap transition-colors duration-[160ms] mid:px-5 mid:text-body",
        "hover:shadow-[inset_0_-4px_0_var(--text)] aria-pressed:bg-ink aria-pressed:text-canvas",
        className
      )}
      {...props}
    />
  );
}

/** Form choices: outlined until picked. */
export function ChoicePill({
  pressed,
  className,
  ...props
}: React.ComponentProps<"button"> & { pressed: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        "min-h-[46px] rounded-full px-[18px] shadow-[inset_0_0_0_1px_var(--quiet)] transition-colors duration-[160ms]",
        "hover:shadow-[inset_0_0_0_2px_var(--text)]",
        "aria-pressed:bg-highlight aria-pressed:text-canvas aria-pressed:shadow-none",
        className
      )}
      {...props}
    />
  );
}
