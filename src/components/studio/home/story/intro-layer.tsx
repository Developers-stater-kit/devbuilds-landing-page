import { Highlight, NoWrap, Stop } from "../../ui/typography";
import { StoryLayer } from "./story-layer";

function Word({ children }: { children: string }) {
  return (
    <span data-m="word" className="inline-block">
      {children}
    </span>
  );
}

/** The gap in the second line is where Work opens from. */
export function IntroLayer() {
  return (
    <StoryLayer name="intro">
      <h2 className="absolute inset-0 flex flex-col justify-center px-gutter pt-10 font-display text-display leading-[1.12] tracking-[-0.02em] mid:leading-[1.14]">
        <span data-m="line-1" className="block whitespace-nowrap">
          <Word>Good</Word> <Word>technology</Word>
        </span>{" "}
        <span className="block whitespace-nowrap">
          <span data-m="line-2" className="inline-block">
            <Word>should</Word> <Word>make</Word>
          </span>
          <span data-m="slot" className="ml-[0.22em] inline-block h-[0.86em] align-[-0.1em]" />
        </span>{" "}
        <span data-m="line-3" className="block whitespace-nowrap">
          <Word>business</Word>{" "}
          <NoWrap>
            <Highlight data-m="word" className="inline-block">
              simpler
            </Highlight>
            <Stop landing="stop-simpler" />
          </NoWrap>
        </span>
      </h2>
    </StoryLayer>
  );
}
