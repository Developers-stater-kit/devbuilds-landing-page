import { PROCESS_STAGES } from "@/lib/studio/process";
import { Highlight, NoWrap, Stop, Title } from "../../ui/typography";
import { StoryLayer } from "../story/story-layer";

export function ProcessLayer() {
  return (
    <StoryLayer name="process" className="theme-stone bg-transparent">
      <Title
        data-m="process-title"
        className="absolute top-[84px] left-gutter w-[calc(100vw-2*var(--gutter))] mid:top-24 mid:w-[32vw]"
      >
        How a messy morning becomes a{" "}
        <NoWrap>
          <Highlight>system</Highlight>
          <Stop />
        </NoWrap>
      </Title>
      <ol
        data-m="process-steps"
        className="absolute bottom-[26px] left-gutter w-[calc(100vw-2*var(--gutter))] mid:bottom-9 mid:w-[27vw]"
      >
        {PROCESS_STAGES.map((stage, index) => (
          <li
            key={stage.title}
            data-m="step"
            data-current={index === 0 ? "" : undefined}
            className="group/step border-t border-line py-2.5 text-quiet transition-colors duration-[160ms] data-current:border-ink data-current:text-ink max-mid:hidden max-mid:data-current:block"
          >
            <b>{stage.title}</b>
            <p className="h-0 overflow-hidden text-quiet opacity-0 group-data-current/step:h-auto group-data-current/step:opacity-100">
              {stage.text}
            </p>
          </li>
        ))}
      </ol>
    </StoryLayer>
  );
}
