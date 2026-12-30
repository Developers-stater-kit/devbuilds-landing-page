import type { Metadata } from "next";
import type { TitledText } from "./types";

export const SITE_URL = "https://devbuilds.in";
export const SITE_NAME = "DevBuilds Studio";
export const SITE_DESCRIPTION =
  "We design and engineer websites, apps and automation for businesses that want to grow.";

export const NAV_LINKS = [
  { name: "Services", href: "/services" },
  { name: "Work", href: "/work" },
  { name: "Studio", href: "/studio" },
  { name: "Labs", href: "/labs" },
  { name: "Contact", href: "/contact" },
];

export const CALL_HREF = "/contact?mode=call#enquiry";
export const PROJECT_HREF = "/contact?mode=project#enquiry";

/** Text in [brackets] waits for the studio. Replace it here before going live. */
export const CONTACT = {
  email: "[Email address]",
  phone: "[Phone and WhatsApp number]",
  hours: "[Working hours and time zone]",
  socials: ["[LinkedIn]", "[Instagram]"],
  legal: ["[Privacy policy]", "[Terms]"],
};

export const WORKING_WITH_US: TitledText[] = [
  { title: "We listen", text: "You explain the problem in your own words." },
  { title: "We plan", text: "You get scope, price and dates before work starts." },
  { title: "We build", text: "You see working screens along the way, not one big reveal." },
  { title: "We stay", text: "We fix, measure and improve after launch." },
];

export const PRINCIPLES: TitledText[] = [
  { title: "Say it plainly", text: "If a simple tool will do, we tell you." },
  { title: "Show the work", text: "You can see and try things while they are being built." },
  {
    title: "Build for the person using it",
    text: "Your team and customers come before our taste.",
  },
  {
    title: "Leave it in good order",
    text: "You own what we build, and you can run it without us.",
  },
];

export const NEXT_STEPS: TitledText[] = [
  { title: "We read it", text: "A founder reads every message. [Reply time to be confirmed]" },
  { title: "We talk", text: "A short call about the problem, not a sales pitch." },
  { title: "You get a plan", text: "Scope, price and dates in plain words." },
];

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, title, description, url: path },
  };
}
