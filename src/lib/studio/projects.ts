import type { Project } from "./types";

/** Concepts, not client work. Keep the "Concept" label until a project is real. */
export const PROJECTS: Project[] = [
  {
    slug: "corner-cafe",
    name: "Corner Café",
    label: "Concept",
    type: "Website and automation",
    serviceSlugs: [
      "websites",
      "automation"
    ],
    desktopImage: "/studio/projects/corner-cafe-desktop.svg",
    phoneImage: "/studio/projects/corner-cafe-phone.svg",
    summary: "A café website that takes orders ahead and tells the kitchen by itself.",
    problem: "Morning orders arrive by phone, chat and at the counter. Someone copies them into a notebook, and some get missed.",
    approach: "One ordering page feeds one list. The kitchen gets a WhatsApp message and the owner sees every order in the admin panel.",
    includes: "Website, online ordering, WhatsApp alerts, admin panel",
    technology: "[Technology to be confirmed]",
    outcome: "This is a concept, so there are no results to report."
  },
  {
    slug: "route-desk",
    name: "Route Desk",
    label: "Concept",
    type: "App",
    serviceSlugs: [
      "apps",
      "automation"
    ],
    desktopImage: "/studio/projects/route-desk-desktop.svg",
    phoneImage: "/studio/projects/route-desk-phone.svg",
    summary: "An app that gives a small delivery team one shared plan for the day.",
    problem: "Drivers call the office to ask what is next. The office calls customers to ask who is home.",
    approach: "The office plans on one map. Drivers see only their next stop, and customers get a message when the driver is close.",
    includes: "Driver app, planning screen, customer messages",
    technology: "[Technology to be confirmed]",
    outcome: "This is a concept, so there are no results to report."
  },
  {
    slug: "studio-oak",
    name: "Studio Oak",
    label: "Concept",
    type: "Website rebuild and SEO",
    serviceSlugs: [
      "websites",
      "seo"
    ],
    desktopImage: "/studio/projects/studio-oak-desktop.svg",
    phoneImage: "/studio/projects/studio-oak-phone.svg",
    summary: "A furniture maker’s old website, rebuilt so people can find it and ask for a quote.",
    problem: "The old site is slow on phones and hides the furniture behind menus. Enquiries go to an inbox nobody checks.",
    approach: "Every piece gets its own page with a clear question form. Enquiries go straight to the workshop’s phone.",
    includes: "Website audit, rebuild, search setup, enquiry form",
    technology: "[Technology to be confirmed]",
    outcome: "This is a concept, so there are no results to report."
  }
];

export function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}

/** The project after this one, wrapping back to the first. */
export function getNextProject(slug: string) {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  return PROJECTS[(index + 1) % PROJECTS.length];
}
