import { STORY_LENGTH } from "@/lib/studio/motion/home/progress";
import { CafeObjects } from "../process-section/cafe-objects";
import { ProcessLayer } from "../process-section/process-layer";
import { ServiceCards } from "../services-section/service-cards";
import { ContactLayer } from "./contact-layer";
import { FoundersLayer } from "./founders-layer";
import { IntroLayer } from "./intro-layer";
import { StoryLayer } from "./story-layer";
import { StoryLinks } from "./story-links";
import { WorkLayer } from "./work-layer";

/** Intro to Contact: a tall track with one screen pinned inside it. Later layers lie on top. */
export function Story() {
  return (
    <>
      <StoryLinks />
      <div
        data-m="track"
        className="relative z-2 -mt-px"
        style={{ height: `${(STORY_LENGTH + 1) * 100}svh` }}
      >
        <div
          data-m="stage"
          data-band="ivory"
          className="theme-ivory sticky top-0 h-svh overflow-hidden"
        >
          <IntroLayer />
          <StoryLayer name="process-back" aria-hidden="true" className="theme-stone" />
          <ServiceCards>
            <ProcessLayer />
          </ServiceCards>
          <FoundersLayer />
          <CafeObjects />
          <WorkLayer />
          <ContactLayer />
        </div>
      </div>
    </>
  );
}
