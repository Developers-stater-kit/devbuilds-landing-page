"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

export function DotExperiment() {
  const [hopping, setHopping] = useState(false);

  return (
    <div className="flex h-[340px] items-end justify-center rounded-card bg-forest pb-12">
      <button
        type="button"
        onClick={() => setHopping(true)}
        onAnimationEnd={() => setHopping(false)}
        className={cn(
          "size-[120px] rounded-full bg-lime text-center font-medium text-forest focus-visible:outline-lime",
          hopping && "animate-hop"
        )}
      >
        Press
      </button>
    </div>
  );
}
