import React, { type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { CAFE_OBJECTS, type CafeObjectData } from "./cafe-data";
import { CAFE_SCREENS } from "./cafe-screens";

function Face({ stages, className, children }: React.ComponentProps<"div"> & { stages: string }) {
  return (
    <div
      data-face={stages}
      className={cn(
        "cafe-face absolute inset-0 overflow-hidden px-[11px] py-[9px] text-small leading-tight mid:px-4 mid:py-3.5 mid:text-body",
        className
      )}
    >
      {children}
    </div>
  );
}

function CafeObject({ object, index }: { object: CafeObjectData; index: number }) {
  const Screen = CAFE_SCREENS[index];
  const colours = {
    "--paper": object.paper,
    "--launch": object.launch,
    "--evolve": object.evolve ?? object.launch,
    "--edge": object.launch === "#ffffff" ? "#d8d9d0" : "transparent",
    "--launch-text": object.launch === "#19251f" ? "#f5f4ef" : "#19251f",
  } as CSSProperties;

  return (
    <div
      data-m="cafe-object"
      style={colours}
      className="invisible absolute top-0 left-0 isolate overflow-hidden rounded-field text-forest contain-paint"
    >
      <i className="cafe-skin absolute inset-0 -z-2 rounded-field" />
      <Face stages="note">
        <b>{object.note}</b>
        {["w-[82%]", "w-[64%]", "w-[74%]"].map((width) => (
          <i key={width} className={`mt-2 block h-0.5 rounded-[2px] bg-current opacity-30 mid:mt-[13px] ${width}`} />
        ))}
      </Face>
      <Face stages="need">
        <b>{object.need}</b>
        <br />
        <span className="text-small">{object.why}</span>
      </Face>
      <Face stages="live" className="cafe-live">
        <Screen />
      </Face>
    </div>
  );
}

/** The picture of the story. The steps beside it say the same in words. */
export function CafeObjects() {
  return (
    <div
      data-m="cafe"
      data-stage="0"
      aria-hidden="true"
      className="cafe theme-ivory pointer-events-none absolute inset-0 origin-top-left bg-transparent"
    >
      <div
        data-m="cafe-frame"
        className="invisible absolute border border-[#bdc0b4] bg-ivory"
      />
      {CAFE_OBJECTS.map((object, index) => (
        <CafeObject key={object.note} object={object} index={index} />
      ))}
    </div>
  );
}
