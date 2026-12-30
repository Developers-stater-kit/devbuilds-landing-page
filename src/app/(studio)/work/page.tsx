import { CtaBand } from "@/components/studio/shared/cta-band";
import { PageIntro } from "@/components/studio/shared/page-intro";
import { Band } from "@/components/studio/ui/band";
import { Highlight, NoWrap, Stop } from "@/components/studio/ui/typography";
import { ProjectList } from "@/components/studio/work/project-list";
import { pageMetadata } from "@/lib/studio/site";

export const metadata = pageMetadata(
  "Work",
  "Three concept projects that show how we think. Client work will appear here as it goes live.",
  "/work"
);

export default function WorkPage() {
  return (
    <>
      <PageIntro
        title={
          <>
            Built to be{" "}
            <NoWrap>
              <Highlight>used</Highlight>
              <Stop />
            </NoWrap>
          </>
        }
      >
        Three concept projects that show how we think. Client work will appear here as it goes
        live.
      </PageIntro>
      <Band theme="ivory" aria-label="Projects">
        <ProjectList />
      </Band>
      <CtaBand />
    </>
  );
}
