import { FounderPanels } from "../../shared/founder-panels";
import { Highlight, NoWrap, Stop, Title } from "../../ui/typography";
import { StoryLayer } from "./story-layer";

export function FoundersLayer() {
  return (
    <StoryLayer name="founders" className="theme-forest">
      <Title className="absolute top-[84px] left-gutter whitespace-nowrap mid:top-24">
        Three founders. One{" "}
        <NoWrap>
          <Highlight>standard</Highlight>
          <Stop landing="stop-standard" />
        </NoWrap>
      </Title>
      <FounderPanels className="absolute inset-x-gutter top-[142px] bottom-5 h-auto mid:top-[200px] mid:bottom-9 mid:h-auto" />
    </StoryLayer>
  );
}
