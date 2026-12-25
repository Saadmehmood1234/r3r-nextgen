import type { MetadataRoute } from "next";
import { listSlugs } from "@/lib/cms";
import { legal, site } from "@/lib/site";

const staticRoutes = [
  "/",
  "/about",
  "/products",
  "/manufacturing",
  "/manufacturing/process",
  "/manufacturing/oem",
  "/manufacturing/white-label",
  "/global-supply",
  "/oem-white-label",
  "/quality-sustainability",
  "/blog",
  "/contact",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseEntries: MetadataRoute.Sitemap = [
    ...staticRoutes,
    ...legal.map((l) => l.href),
  ].map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified: new Date(),
  }));

  try {
    const slugs = await listSlugs();
    const postEntries: MetadataRoute.Sitemap = slugs.items
      .filter((item) => !item.noIndex)
      .map((item) => ({
        url: item.canonicalUrl ?? `${site.url}/blog/${item.slug}`,
        lastModified: new Date(item.updatedAt || item.publishedAt),
      }));
    return [...baseEntries, ...postEntries];
  } catch {
    return baseEntries;
  }
}
