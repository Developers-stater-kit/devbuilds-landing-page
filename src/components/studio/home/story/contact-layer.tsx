import { ContactActions } from "../../shared/contact-actions";
import { Display, Highlight, NoWrap } from "../../ui/typography";
import { StoryLayer } from "./story-layer";

export function ContactLayer() {
  return (
    <StoryLayer name="contact" className="theme-lime">
      <Display
        data-m="contact-title"
        className="absolute top-[120px] left-gutter max-w-[min(900px,calc(100vw-2*var(--gutter)))] mid:top-[30svh]"
      >
        Have a business problem worth{" "}
        <NoWrap>
          <Highlight>solving</Highlight>?
        </NoWrap>
      </Display>
      <div
        data-m="contact-actions"
        className="absolute bottom-[9svh] left-gutter max-mid:right-gutter mid:bottom-[33svh]"
      >
        <ContactActions className="max-mid:flex-col" />
      </div>
    </StoryLayer>
  );
}
