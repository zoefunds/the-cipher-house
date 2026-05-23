import { notFound } from "next/navigation";
import { DocArticle } from "@/components/docs/doc-article";
import { getPageBySlug } from "@/lib/docs";

export default function DocsIndexPage() {
  const page = getPageBySlug("");
  if (!page) notFound();
  return <DocArticle page={page} showBreadcrumbs={false} />;
}
