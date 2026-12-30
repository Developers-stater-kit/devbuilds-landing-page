import React from "react";
import { CONTACT, NAV_LINKS } from "@/lib/studio/site";
import { SERVICES } from "@/lib/studio/services";
import { Highlight, NoWrap, Title } from "../ui/typography";
import { NavLink } from "../ui/text-link";
import { Wordmark } from "./wordmark";

const PAGES = [{ name: "Home", href: "/" }, ...NAV_LINKS];
const SERVICE_PAGES = SERVICES.map((service) => ({
  name: service.name,
  href: `/services/${service.slug}`,
}));

function FooterLinks({ title, links }: { title: string; links: typeof PAGES }) {
  return (
    <nav aria-label={`Footer ${title.toLowerCase()}`}>
      <p className="text-small text-quiet">{title}</p>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <NavLink href={link.href}>{link.name}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function StudioFooter() {
  return (
    <footer data-band="forest" className="theme-forest px-gutter pt-18 pb-7 mid:pt-24 mid:pb-9">
      <div className="mx-auto max-w-[1312px]">
        <div className="mb-12 grid grid-cols-2 gap-x-5 gap-y-7 mid:mb-18 mid:grid-cols-[5fr_2fr_3fr_2fr] mid:gap-8">
          <Title as="p" className="col-span-2 mid:col-span-1">
            Three people. Every kind of{" "}
            <NoWrap>
              <Highlight>screen</Highlight>.
            </NoWrap>
          </Title>
          <FooterLinks title="Pages" links={PAGES} />
          <FooterLinks title="Services" links={SERVICE_PAGES} />
          <div>
            <p className="text-small text-quiet">Contact</p>
            <p className="pt-[11px]">
              {[CONTACT.email, CONTACT.phone, ...CONTACT.socials].map((line) => (
                <React.Fragment key={line}>
                  {line}
                  <br />
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>
        <Wordmark className="h-auto w-full" />
        <div className="mt-7 flex flex-wrap justify-between gap-4 text-small text-quiet">
          <span>DevBuilds Studio, {new Date().getFullYear()}</span>
          <span className="flex gap-3">
            {CONTACT.legal.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
