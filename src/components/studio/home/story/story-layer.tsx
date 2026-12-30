import React from "react";
import { cn } from "@/lib/utils";

interface StoryLayerProps extends React.ComponentProps<"section"> {
  name: string;
}

/** One full-screen layer of the pinned story. The motion shows and hides it. */
export function StoryLayer({ name, className, ...props }: StoryLayerProps) {
  return <section data-m={name} className={cn("invisible absolute inset-0", className)} {...props} />;
}
