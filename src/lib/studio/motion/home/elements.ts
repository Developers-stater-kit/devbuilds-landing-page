/** Every element the homepage moves. Markup names them with data-m="name". */
const SINGLE = [
  "hero", "stop", "panel", "order-web", "order-phone", "order-admin",
  "track", "stage", "intro", "line-1", "line-2", "line-3", "slot", "stop-simpler",
  "work", "work-frame", "work-phone",
  "services", "services-title", "services-tabs",
  "process-back", "process", "process-title", "process-steps",
  "cafe", "cafe-frame",
  "founders", "stop-standard",
  "contact", "contact-title", "contact-actions",
  "dot", "preloader", "preloader-mark", "preloader-dot",
] as const;

/** Elements that come in groups, in order. */
const GROUPS = [
  "hero-screen", "word", "card", "cafe-object", "step", "founder",
  "work-image", "work-phone-image", "work-name", "work-stop", "work-info",
  "preloader-letter", "preloader-sheet",
] as const;

type SingleName = (typeof SINGLE)[number];
type GroupName = (typeof GROUPS)[number];

export type HomeElements = {
  one: Record<SingleName, HTMLElement>;
  all: Record<GroupName, HTMLElement[]>;
};

export function findHomeElements(root: HTMLElement): HomeElements {
  const query = (name: string) =>
    Array.from(root.querySelectorAll<HTMLElement>(`[data-m="${name}"]`));

  const one = {} as HomeElements["one"];
  for (const name of SINGLE) {
    const [element] = query(name);
    if (!element) throw new Error(`Homepage motion: no element with data-m="${name}"`);
    one[name] = element;
  }
  const all = {} as HomeElements["all"];
  for (const name of GROUPS) all[name] = query(name);
  return { one, all };
}
