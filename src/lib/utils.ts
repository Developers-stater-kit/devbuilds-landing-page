import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// The studio type sizes have custom names. Without this, tailwind-merge reads
// them as colours and drops them when a text colour is also set.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "title", "body", "small"],
      radius: ["panel", "card", "media", "field"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
