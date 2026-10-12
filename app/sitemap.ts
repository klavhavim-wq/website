import type { MetadataRoute } from "next";
import { nav, contact } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [...nav.map((n) => n.href), "/accessibility"].map((path) => ({
    url: `${contact.siteUrl}${path === "/" ? "" : path}`,
    lastModified: now,
  }));
}
