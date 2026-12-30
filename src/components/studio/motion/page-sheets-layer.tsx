import React from "react";

const SHEETS = ["bg-forest-raised", "bg-green", "bg-lime"];

/** Three sheets that cross the screen between pages; the last one carries the page's name. */
export function PageSheets({ ref, name }: { ref: React.Ref<HTMLDivElement>; name: string }) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none invisible fixed inset-0 z-90 overflow-hidden text-forest"
    >
      {SHEETS.map((tone, index) => (
        <div
          key={tone}
          data-sheet
          className={`absolute inset-x-0 -inset-y-11 flex items-center justify-center rounded-[44px] will-change-transform ${tone}`}
        >
          {index === SHEETS.length - 1 && (
            <span className="block overflow-hidden px-[0.12em] pt-[0.1em] pb-[0.22em] font-display text-display tracking-[-0.02em]">
              <span data-sheet-name className="inline-block">
                {name}
                <i data-sheet-stop className="ml-[0.05em] inline-block size-[0.18em]" />
              </span>
            </span>
          )}
        </div>
      ))}
      <i
        data-sheet-dot
        className="absolute -top-[50px] -left-[50px] size-[100px] rounded-full bg-forest"
      />
    </div>
  );
}
