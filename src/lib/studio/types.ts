export type BandTheme = "forest" | "ivory" | "stone" | "lime";

export type TitledText = { title: string; text: string };

export type Question = { question: string; answer: string };

export type Service = {
  slug: string;
  name: string;
  headline: { plain: string; highlight: string };
  cardLine: string;
  lead: string;
  problemLine: string;
  deliverables: TitledText[];
  signs: string[];
  faq: Question[];
  relatedProjectSlug: string;
};

export type Project = {
  slug: string;
  name: string;
  label: string;
  type: string;
  serviceSlugs: string[];
  desktopImage: string;
  phoneImage: string;
  summary: string;
  problem: string;
  approach: string;
  includes: string;
  technology: string;
  outcome: string;
};

export type Founder = {
  name: string;
  role: string;
  bio: string;
  links: string[];
};
