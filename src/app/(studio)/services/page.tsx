import { CtaBand } from "@/components/studio/shared/cta-band";
import { FaqSection } from "@/components/studio/shared/faq-section";
import { PageIntro } from "@/components/studio/shared/page-intro";
import { StepList } from "@/components/studio/shared/step-list";
import { ProblemList, ServiceList } from "@/components/studio/services/service-list";
import { Band, SplitStart } from "@/components/studio/ui/band";
import { Highlight, NoWrap, Stop, Title } from "@/components/studio/ui/typography";
import { GENERAL_QUESTIONS } from "@/lib/studio/services";
import { WORKING_WITH_US, pageMetadata } from "@/lib/studio/site";

export const metadata = pageMetadata(
  "Services",
  "Websites, apps, automation, SEO, social media, and website audits. Most projects use two or three of them together.",
  "/services"
);

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        title={
          <>
            We build what your business is{" "}
            <NoWrap>
              <Highlight>missing</Highlight>
              <Stop />
            </NoWrap>
          </>
        }
      >
        Six services. Most projects use two or three of them together.
      </PageIntro>
      <Band theme="ivory" aria-label="All services">
        <ServiceList />
      </Band>
      <Band theme="stone">
        <SplitStart>
          <Title>
            Which one sounds{" "}
            <NoWrap>
              <Highlight>familiar</Highlight>?
            </NoWrap>
          </Title>
          <ProblemList />
        </SplitStart>
      </Band>
      <Band theme="forest">
        <Title className="mb-11">
          What working with us <Highlight>feels like</Highlight>
        </Title>
        <StepList steps={WORKING_WITH_US} />
      </Band>
      <FaqSection questions={GENERAL_QUESTIONS} />
      <CtaBand />
    </>
  );
}
