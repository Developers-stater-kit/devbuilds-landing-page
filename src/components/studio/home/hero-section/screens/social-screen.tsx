import { StudioTag } from "../../../ui/tag";
import { Title } from "../../../ui/typography";
import { ConceptScreen } from "./concept-screen";

export function SocialScreen() {
  return (
    <ConceptScreen
      service="social-media"
      label="Social media"
      depth={5}
      className="hidden bg-green px-5 py-[18px] text-forest mid:top-[464px] mid:left-9 mid:flex mid:h-[196px] mid:w-[300px] mid:flex-col mid:justify-between"
    >
      <span className="flex items-center justify-between">
        <b>Social media</b>
        <StudioTag className="bg-forest text-ivory">Concept</StudioTag>
      </span>
      <Title as="p">
        Stuck is a good place to <i>start</i>.
      </Title>
    </ConceptScreen>
  );
}
