import { WORDMARK_DOT, WORDMARK_LETTERS, WORDMARK_VIEWBOX } from "@/lib/studio/wordmark-paths";
import { cn } from "@/lib/utils";

/** The "i" keeps its own fixed dot. Give the link around it a label. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={WORDMARK_VIEWBOX}
      className={cn("block overflow-visible fill-current", className)}
    >
      {WORDMARK_LETTERS.map((path, index) => (
        <path key={index} d={path} />
      ))}
      <circle {...WORDMARK_DOT} className="fill-dot" />
    </svg>
  );
}
