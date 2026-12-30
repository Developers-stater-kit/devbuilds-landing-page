import { EnquiryForm } from "@/components/studio/contact/enquiry-form";
import { getCallDays } from "@/components/studio/contact/enquiry-schema";
import { PageIntro } from "@/components/studio/shared/page-intro";
import { StepList } from "@/components/studio/shared/step-list";
import { Band, SplitStart } from "@/components/studio/ui/band";
import { Highlight, NoWrap, Stop, Title } from "@/components/studio/ui/typography";
import { CONTACT, NEXT_STEPS, pageMetadata } from "@/lib/studio/site";

export const metadata = pageMetadata(
  "Contact",
  "Book a call to talk it through, or start a project if you already know what you need.",
  "/contact"
);

type Props = { searchParams: Promise<{ mode?: string | string[] }> };

export default async function ContactPage({ searchParams }: Props) {
  const mode = (await searchParams).mode === "project" ? "project" : "call";

  return (
    <>
      <PageIntro
        theme="lime"
        title={
          <>
            Tell us what is not{" "}
            <NoWrap>
              <Highlight>working</Highlight>
              <Stop />
            </NoWrap>
          </>
        }
      >
        Choose a call if you want to talk it through. Choose a project if you already know what
        you need.
      </PageIntro>
      <Band theme="ivory" id="enquiry">
        <SplitStart>
          <div className="flex flex-col gap-7">
            <Title>
              Or reach us <Highlight>directly</Highlight>
            </Title>
            <address className="not-italic">
              {CONTACT.email}
              <br />
              {CONTACT.phone}
              <br />
              {CONTACT.hours}
            </address>
          </div>
          <EnquiryForm key={mode} initialMode={mode} callDays={getCallDays()} />
        </SplitStart>
      </Band>
      <Band theme="forest">
        <Title className="mb-11">
          What happens <Highlight>next</Highlight>
        </Title>
        <StepList steps={NEXT_STEPS} />
      </Band>
    </>
  );
}
