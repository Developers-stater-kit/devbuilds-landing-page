import type { BandTheme, Question } from "@/lib/studio/types";
import { Band, SplitStart } from "../ui/band";
import { Highlight, Title } from "../ui/typography";

export function FaqSection({
  questions,
  theme = "ivory",
}: {
  questions: Question[];
  theme?: BandTheme;
}) {
  return (
    <Band theme={theme} id="faq">
      <SplitStart>
        <Title>
          Fair <Highlight>questions</Highlight>
        </Title>
        <div className="border-b border-line">
          {questions.map((item) => (
            <details key={item.question} className="group/faq border-t border-line">
              <summary className="flex min-h-[68px] list-none items-center justify-between gap-6 font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
                <i
                  aria-hidden="true"
                  className="size-3 flex-none rounded-full bg-dot transition-transform duration-[320ms] ease-settle group-open/faq:scale-[1.8]"
                />
              </summary>
              <p className="max-w-[760px] pr-10 pb-6 text-quiet">{item.answer}</p>
            </details>
          ))}
        </div>
      </SplitStart>
    </Band>
  );
}
