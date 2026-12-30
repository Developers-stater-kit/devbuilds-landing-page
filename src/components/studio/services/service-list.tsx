import { SERVICES } from "@/lib/studio/services";
import { RowLink } from "../shared/row-link";
import { Title } from "../ui/typography";

export function ServiceList() {
  return (
    <div>
      {SERVICES.map((service) => (
        <RowLink
          key={service.slug}
          href={`/services/${service.slug}`}
          className="mid:grid-cols-[6fr_6fr_24px]"
        >
          <Title>{service.name}</Title>
          <span className="text-quiet max-mid:row-start-2">{service.cardLine}</span>
        </RowLink>
      ))}
    </div>
  );
}

/** The same services, listed by the problem that brings people to them. */
export function ProblemList() {
  return (
    <div>
      {SERVICES.map((service) => (
        <RowLink key={service.slug} href={`/services/${service.slug}`}>
          <span>{service.problemLine}</span>
        </RowLink>
      ))}
    </div>
  );
}
