import { CtaBand } from "@/components/studio/shared/cta-band";
import { DetailList } from "@/components/studio/shared/detail-list";
import { FounderPanels } from "@/components/studio/shared/founder-panels";
import { PageIntro } from "@/components/studio/shared/page-intro";
import { Band, SplitStart } from "@/components/studio/ui/band";
import { Highlight, NoWrap, Stop, Title } from "@/components/studio/ui/typography";
import { PRINCIPLES, pageMetadata } from "@/lib/studio/site";

export const metadata = pageMetadata(
  "Studio",
  "DevBuilds Studio is three people who design, build and look after digital products for businesses worldwide.",
  "/studio"
);

export default function StudioPage() {
  return (
    <>
      <PageIntro
        title={
          <>
            Beyond Ideas. Into{" "}
            <NoWrap>
              <Highlight>Innovation</Highlight>
              <Stop />
            </NoWrap>
          </>
        }
      >
        DevBuilds Studio is three people who design, build and look after digital products for
        businesses worldwide.
      </PageIntro>
      <Band theme="ivory">
        <SplitStart>
          <Title>
            Why we <Highlight>exist</Highlight>
          </Title>
          <div className="flex flex-col gap-5">
            <p>
              Many businesses run on tools that never talk to each other. The website is in one
              place, the orders in another, and someone copies between them every evening.
            </p>
            <p>
              We started DevBuilds to join those pieces up. Creativity decides what is worth
              making. Technology makes sure it keeps working.
            </p>
            <p className="text-quiet">[Your own founding story goes here.]</p>
          </div>
        </SplitStart>
      </Band>
      <Band theme="forest">
        <Title className="mb-9">
          The people you will <Highlight>talk to</Highlight>
        </Title>
        <FounderPanels />
      </Band>
      <Band theme="stone">
        <SplitStart>
          <Title>
            What we hold <Highlight>ourselves to</Highlight>
          </Title>
          <DetailList items={PRINCIPLES} />
        </SplitStart>
      </Band>
      <CtaBand />
    </>
  );
}
