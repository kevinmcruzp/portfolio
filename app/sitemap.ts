import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { PROJECTS } from "./data/projects";
import { SITE_URL, localizedPath } from "./lib/seo";

const PAGES = [
  "/",
  "/about",
  "/projects",
  ...PROJECTS.map((project) => `/projects/${project.key}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}${localizedPath(href, locale)}`,
      lastModified: new Date(),
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${SITE_URL}${localizedPath(href, l)}`])
        ),
      },
    }))
  );
}
