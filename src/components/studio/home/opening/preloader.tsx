import { WORDMARK_DOT, WORDMARK_LETTERS, WORDMARK_VIEWBOX } from "@/lib/studio/wordmark-paths";

const SHEETS = ["bg-lime", "bg-green", "bg-forest"];

/** First visit only. Hidden unless the script in the root layout set `data-intro`. */
export function Preloader() {
  return (
    <div data-m="preloader" aria-hidden="true" className="studio-preloader fixed inset-0 z-70 overflow-hidden">
      {SHEETS.map((tone) => (
        <i
          key={tone}
          data-m="preloader-sheet"
          className={`absolute inset-x-0 -inset-y-11 rounded-[44px] will-change-transform ${tone}`}
        />
      ))}
      <svg
        data-m="preloader-mark"
        viewBox={WORDMARK_VIEWBOX}
        className="absolute w-0 origin-top-left overflow-visible fill-ivory"
      >
        {WORDMARK_LETTERS.map((path, index) => (
          <path key={index} data-m="preloader-letter" d={path} />
        ))}
        <circle data-m="preloader-dot" {...WORDMARK_DOT} opacity="0" className="fill-lime" />
      </svg>
    </div>
  );
}

/** The one dot that travels through the homepage. */
export function TravellingDot() {
  return (
    <i
      data-m="dot"
      aria-hidden="true"
      className="travelling-dot pointer-events-none invisible fixed -top-[50px] -left-[50px] z-36 size-[100px] rounded-full bg-lime will-change-transform"
    />
  );
}
