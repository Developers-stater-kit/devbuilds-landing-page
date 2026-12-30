import { DotExperiment } from "@/components/studio/labs/dot-experiment";
import { CtaBand } from "@/components/studio/shared/cta-band";
import { DetailList } from "@/components/studio/shared/detail-list";
import { PageIntro } from "@/components/studio/shared/page-intro";
import { Band, SplitStart } from "@/components/studio/ui/band";
import { Highlight, NoWrap, Stop, Title } from "@/components/studio/ui/typography";
import { pageMetadata } from "@/lib/studio/site";

export const metadata = pageMetadata(
  "Labs",
  "Things we build to learn. Some become part of client work. Some stay toys.",
  "/labs"
);

const EXPERIMENTS = [
  { title: "[Experiment name]", text: "Experiment. [One line about the question it asks.]" },
  { title: "[Experiment name]", text: "Experiment. [One line about the question it asks.]" },
];

export default function LabsPage() {
  return (
    <>
      <PageIntro
        title={
          <>
            Small experiments, big{" "}
            <NoWrap>
              <Highlight>questions</Highlight>
              <Stop />
            </NoWrap>
          </>
        }
      >
        Things we build to learn. Some become part of client work. Some stay toys.
      </PageIntro>
      <Band theme="ivory">
        <SplitStart>
          <div>
            <Title>
              The <Highlight>dot</Highlight>
            </Title>
            <p className="mt-4 text-quiet">
              How little movement does a shape need before it feels alive? Press it.
            </p>
          </div>
          <DotExperiment />
        </SplitStart>
      </Band>
      <Band theme="stone" aria-label="More experiments">
        <DetailList items={EXPERIMENTS} />
      </Band>
      <CtaBand />
    </>
  );
}
