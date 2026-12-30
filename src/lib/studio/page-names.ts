import { PROJECTS } from "./projects";
import { SERVICES } from "./services";
import { NAV_LINKS } from "./site";

const NAMES = new Map<string, string>([
  ["/", "Home"],
  ...NAV_LINKS.map(({ href, name }): [string, string] => [href, name]),
  ...SERVICES.map(({ slug, name }): [string, string] => [`/services/${slug}`, name]),
  ...PROJECTS.map(({ slug, name }): [string, string] => [`/work/${slug}`, name]),
]);

/** The name shown between pages. Pages without one, such as /templates, open normally. */
export const getPageName = (pathname: string) => NAMES.get(pathname);

/** Going home, or from a page to the list it belongs to. */
export const isGoingBack = (from: string, to: string) => to === "/" || from.startsWith(`${to}/`);
