export type DocTone = "info" | "success" | "warn";

export type DocBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "callout"; tone?: DocTone; title?: string; text: string }
  | { type: "cards"; items: { title: string; text: string }[] }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "faq"; items: { q: string; a: string }[] }
  | { type: "divider" };

export type DocPage = {
  slug: string;
  title: string;
  description: string;
  blocks: DocBlock[];
};

export type DocSection = {
  title: string;
  icon: string;
  pages: DocPage[];
};
