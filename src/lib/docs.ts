import { docs } from "@/data/docs";
import type { DocBlock, DocPage, DocSection } from "@/types/docs";

export type FlatPage = DocPage & { section: string; href: string };

export function docHref(slug: string) {
  return slug === "" ? "/docs" : `/docs/${slug}`;
}

export function getSections(): DocSection[] {
  return docs;
}

export function getFlatPages(): FlatPage[] {
  const out: FlatPage[] = [];
  for (const section of docs) {
    for (const page of section.pages) {
      out.push({ ...page, section: section.title, href: docHref(page.slug) });
    }
  }
  return out;
}

export function getPageBySlug(slug: string): FlatPage | undefined {
  return getFlatPages().find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return getFlatPages()
    .map((p) => p.slug)
    .filter((s) => s !== "");
}

export function getAdjacent(slug: string): { prev?: FlatPage; next?: FlatPage } {
  const pages = getFlatPages();
  const i = pages.findIndex((p) => p.slug === slug);
  if (i === -1) return {};
  return { prev: pages[i - 1], next: pages[i + 1] };
}

export function blockToText(block: DocBlock): string {
  switch (block.type) {
    case "heading":
    case "paragraph":
      return block.text;
    case "list":
      return block.items.join(" ");
    case "callout":
      return [block.title, block.text].filter(Boolean).join(" ");
    case "cards":
    case "steps":
      return block.items.map((i) => `${i.title} ${i.text}`).join(" ");
    case "faq":
      return block.items.map((i) => `${i.q} ${i.a}`).join(" ");
    default:
      return "";
  }
}

export type SearchDoc = {
  slug: string;
  title: string;
  section: string;
  description: string;
  href: string;
  text: string;
};

export function getSearchIndex(): SearchDoc[] {
  return getFlatPages().map((p) => ({
    slug: p.slug,
    title: p.title,
    section: p.section,
    description: p.description,
    href: p.href,
    text: p.blocks.map(blockToText).join(" ").toLowerCase(),
  }));
}
