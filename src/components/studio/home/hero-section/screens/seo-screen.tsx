import { StudioTag } from "../../../ui/tag";
import { ConceptScreen } from "./concept-screen";

export function SeoScreen() {
  return (
    <ConceptScreen
      service="seo"
      label="SEO"
      depth={2}
      className="theme-ivory top-0 left-0 h-[146px] w-[322px] bg-white px-4 py-3.5 mid:left-[640px] mid:h-[136px] mid:w-[430px] mid:px-5 mid:py-[18px]"
    >
      <span className="flex items-center justify-between gap-2.5">
        <span className="flex-1 rounded-full border border-line px-4 py-1.5 text-small">
          technology studio
        </span>
        <StudioTag>Concept</StudioTag>
      </span>
      <b className="mt-3 block text-highlight">DevBuilds Studio</b>
      <span className="block text-small text-quiet">
        Websites, apps and automation, made by three founders.
      </span>
    </ConceptScreen>
  );
}
