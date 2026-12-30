import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/studio/projects";
import { SERVICES } from "@/lib/studio/services";
import { SITE_URL } from "@/lib/studio/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    ...SERVICES.map(({ slug }) => ({ path: `/services/${slug}`, priority: 0.8 })),
    { path: "/work", priority: 0.8 },
    ...PROJECTS.map(({ slug }) => ({ path: `/work/${slug}`, priority: 0.6 })),
    { path: "/studio", priority: 0.6 },
    { path: "/contact", priority: 0.6 },
    { path: "/labs", priority: 0.4 },
    { path: "/templates", priority: 0.4 },
    { path: "/ui", priority: 0.4 },
    { path: "/about", priority: 0.3 },
  ];

  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
