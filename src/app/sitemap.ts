import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: siteConfig.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/#ecosystem`, lastModified: now, priority: 0.9 },
    { url: `${siteConfig.url}/#about`,     lastModified: now, priority: 0.8 },
  ];
}
