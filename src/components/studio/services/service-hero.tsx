import type { Service } from "@/lib/studio/types";
import { ContactActions } from "../shared/contact-actions";
import { Band, SplitEnd } from "../ui/band";
import { TextLink } from "../ui/text-link";
import { Display, Highlight, Stop } from "../ui/typography";
import { ServiceIllustration } from "./service-illustration";

export function ServiceHero({ service }: { service: Service }) {
  return (
    <Band theme="forest" first>
      <TextLink data-enter href="/services">
        All services
      </TextLink>
      <SplitEnd className="mt-4">
        <div>
          <Display as="h1">
            {service.headline.plain}{" "}
            <Highlight>
              {service.headline.highlight}
              <Stop />
            </Highlight>
          </Display>
          <p data-enter className="mt-[22px] mb-6 max-w-[540px] text-quiet">{service.lead}</p>
          <div data-enter>
            <ContactActions />
          </div>
        </div>
        <div data-enter>
          <ServiceIllustration slug={service.slug} />
        </div>
      </SplitEnd>
    </Band>
  );
}
