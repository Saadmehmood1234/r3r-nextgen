import type { MetadataRoute } from "next";
import { legal, site } from "@/lib/site";

const routes = [
  "/",
  "/about",
  "/products",
  "/manufacturing",
  "/oem-white-label",
  "/quality-sustainability",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...routes, ...legal.map((l) => l.href)].map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified: new Date(),
  }));
}
