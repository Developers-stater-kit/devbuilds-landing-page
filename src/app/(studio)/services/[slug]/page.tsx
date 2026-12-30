import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/studio/shared/cta-band";
import { DetailList } from "@/components/studio/shared/detail-list";
import { FaqSection } from "@/components/studio/shared/faq-section";
import { RowLink } from "@/components/studio/shared/row-link";
import { RelatedWork } from "@/components/studio/services/related-work";
import { ServiceHero } from "@/components/studio/services/service-hero";
import { Band, SplitStart } from "@/components/studio/ui/band";
import { Highlight, Title } from "@/components/studio/ui/typography";
import { getProject } from "@/lib/studio/projects";
import { COMMON_QUESTIONS, SERVICES, getNextService, getService } from "@/lib/studio/services";
import { pageMetadata } from "@/lib/studio/site";

type Props = { params: Promise<{ slug: string }> };

// Unknown slugs get the finished 404 page. Remove this once slugs come from a database.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata(service.name, service.lead, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const project = getProject(service.relatedProjectSlug);
  const next = getNextService(service.slug);

  return (
    <>
      <ServiceHero service={service} />
      <Band theme="ivory">
        <SplitStart>
          <Title>
            What you <Highlight>get</Highlight>
          </Title>
          <DetailList items={service.deliverables} />
        </SplitStart>
      </Band>
      <Band theme="stone">
        <SplitStart>
          <Title>
            You may need this <Highlight>if</Highlight>
          </Title>
          <ul className="border-b border-line">
            {service.signs.map((sign) => (
              <li key={sign} className="border-t border-line py-[22px]">
                {sign}
              </li>
            ))}
          </ul>
        </SplitStart>
      </Band>
      {project && <RelatedWork project={project} />}
      <FaqSection questions={[...service.faq, ...COMMON_QUESTIONS]} />
      <CtaBand />
      <Band theme="stone">
        <RowLink
          href={`/services/${next.slug}`}
          className="border-0 last:border-b-0 mid:grid-cols-[6fr_6fr_24px]"
        >
          <Title>{next.name}</Title>
          <span className="text-quiet max-mid:row-start-2">Next service</span>
        </RowLink>
      </Band>
    </>
  );
}
