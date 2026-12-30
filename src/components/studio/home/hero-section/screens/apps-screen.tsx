import { cn } from "@/lib/utils";
import { PROCESS_STAGES } from "@/lib/studio/process";
import { StudioTag } from "../../../ui/tag";
import { Title } from "../../../ui/typography";
import { ConceptScreen } from "./concept-screen";

const STAGES = PROCESS_STAGES.slice(0, 5).map((stage) => stage.title);
const CURRENT = 2;

export function AppsScreen() {
  return (
    <ConceptScreen
      service="apps"
      label="Apps"
      depth={3}
      className="theme-ivory top-[352px] right-0 h-[388px] w-[178px] rounded-[32px] border-6 border-forest-line bg-white mid:top-[120px] mid:h-[520px] mid:w-[276px] mid:rounded-[42px] mid:border-8"
    >
      <div className="flex h-full flex-col px-3 py-4 mid:px-[18px] mid:py-[22px]">
        <span className="flex flex-wrap items-center justify-between gap-1.5">
          <b>Your project</b>
          <StudioTag>Concept</StudioTag>
        </span>
        <span className="mt-3 mb-1.5 flex flex-col gap-2.5 rounded-[20px] bg-lime px-4 py-3.5 mid:mt-4 mid:mb-2.5 mid:gap-[22px]">
          <span className="text-small">This week</span>
          <Title as="p">{STAGES[CURRENT]}</Title>
        </span>
        {STAGES.map((stage, index) => (
          <span
            key={stage}
            className={cn(
              "relative py-2 pl-7 text-quiet",
              "before:absolute before:top-1/2 before:left-1 before:-mt-1.5 before:size-3 before:rounded-full before:content-['']",
              index <= CURRENT ? "before:bg-green" : "before:border-2 before:border-green",
              index === CURRENT && "font-medium text-ink"
            )}
          >
            {stage}
          </span>
        ))}
        <span className="mt-auto hidden rounded-full bg-forest px-5 py-2.5 text-center font-medium text-ivory mid:block">
          See the screens
        </span>
      </div>
    </ConceptScreen>
  );
}
