import { Breadcrumbs } from "./breadcrumbs";
import { DocBlocks } from "./doc-block";
import { DocPager } from "./doc-pager";
import { getAdjacent, type FlatPage } from "@/lib/docs";

export function DocArticle({
  page,
  showBreadcrumbs = true,
}: {
  page: FlatPage;
  showBreadcrumbs?: boolean;
}) {
  const { prev, next } = getAdjacent(page.slug);

  const [first, ...rest] = page.blocks;
  const hasHeading = first && first.type === "heading";
  const heading = hasHeading ? first.text : page.title;
  const bodyBlocks = hasHeading ? rest : page.blocks;

  return (
    <article className="min-w-0 max-w-3xl">
      {showBreadcrumbs && <Breadcrumbs section={page.section} title={page.title} />}

      <header className="mb-10">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-bone-600)]">
          {page.section}
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--color-ink)]">
          {heading}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-[var(--color-bone-700)]">
          {page.description}
        </p>
      </header>

      <DocBlocks blocks={bodyBlocks} />
      <DocPager prev={prev} next={next} />
    </article>
  );
}
