import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getFlatPages } from "@/lib/docs";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const base: MetadataRoute.Sitemap = [
    { url: siteConfig.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${siteConfig.url}/#ecosystem`, lastModified: now, priority: 0.9 },
    { url: `${siteConfig.url}/#about`, lastModified: now, priority: 0.8 },
  ];

  const docs: MetadataRoute.Sitemap = getFlatPages().map((p) => ({
    url: `${siteConfig.url}${p.href}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: p.slug === "" ? 0.9 : 0.7,
  }));

  return [...base, ...docs];
}
