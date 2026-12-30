import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";

/** The dot before the label grows until it fills the button. */
const studioButtonVariants = cva(
  [
    "relative isolate inline-block overflow-hidden rounded-full text-left font-ui font-medium whitespace-nowrap",
    "transition-[color,transform] duration-[180ms] active:scale-[0.98]",
    "before:absolute before:inset-[1.5px] before:-z-1 before:rounded-full before:content-['']",
    "before:transition-[clip-path] before:duration-[440ms] before:ease-settle",
    "before:[clip-path:circle(4px_at_var(--dot-x)_50%)]",
    "hover:before:[clip-path:circle(160%_at_var(--dot-x)_50%)]",
    "focus-visible:before:[clip-path:circle(160%_at_var(--dot-x)_50%)]",
    "active:before:[clip-path:circle(160%_at_var(--dot-x)_50%)]",
    "disabled:pointer-events-none disabled:bg-line disabled:text-quiet disabled:before:hidden",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-[var(--button)] text-[var(--button-text)] before:bg-[var(--button-dot)]",
          "hover:text-[var(--button-hover-text)] focus-visible:text-[var(--button-hover-text)] active:text-[var(--button-hover-text)]",
        ],
        secondary: [
          "text-ink shadow-[inset_0_0_0_1px_var(--quiet)] before:bg-[var(--second-fill)]",
          "hover:text-[var(--second-hover-text)] focus-visible:text-[var(--second-hover-text)] active:text-[var(--second-hover-text)]",
        ],
      },
      size: {
        default:
          "h-[52px] pr-5 pl-9 text-body leading-[52px] [--dot-x:20px] mid:pr-[26px] mid:pl-[42px] mid:[--dot-x:23.5px]",
        nav: "h-11 pr-5 pl-[34px] text-small leading-[44px] [--dot-x:19px]",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  }
);

export function StudioButton({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof studioButtonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(studioButtonVariants({ variant, size, className }))} {...props} />;
}
