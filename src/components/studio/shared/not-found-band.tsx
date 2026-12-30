import Link from "next/link";
import { Band } from "../ui/band";
import { StudioButton } from "../ui/studio-button";
import { Display, Highlight, NoWrap, Stop } from "../ui/typography";

export function NotFoundBand() {
  return (
    <Band theme="forest" first className="flex min-h-svh items-center" innerClassName="w-full">
      <Display as="h1">
        This page is not{" "}
        <NoWrap>
          <Highlight>here</Highlight>
          <Stop />
        </NoWrap>
      </Display>
      <p data-enter className="mt-[22px] mb-7 text-quiet">The link may be old, or typed slightly wrong.</p>
      <div data-enter className="flex flex-wrap gap-2 mid:gap-3">
        <StudioButton asChild>
          <Link href="/">Go to homepage</Link>
        </StudioButton>
        <StudioButton asChild variant="secondary">
          <Link href="/work">See our work</Link>
        </StudioButton>
      </div>
    </Band>
  );
}
