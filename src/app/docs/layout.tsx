import type { Metadata } from "next";
import { Background } from "@/components/layout/background";
import { Container } from "@/components/ui/container";
import { DocsSidebar } from "@/components/docs/docs-sidebar";
import { DocSearch } from "@/components/docs/doc-search";
import { MobileDocsNav } from "@/components/docs/mobile-docs-nav";
import { getSearchIndex } from "@/lib/docs";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Documentation",
  description: `Documentation for ${siteConfig.name}: the unified home of a confidential finance ecosystem.`,
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const index = getSearchIndex();

  return (
    <main className="relative">
      <Background />
      <Container className="pt-28 sm:pt-32 pb-24">
        <div className="lg:grid lg:grid-cols-[256px_1fr] lg:gap-12 xl:gap-16">
          {/* Sidebar (desktop) */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 max-h-[calc(100dvh-9rem)] overflow-y-auto pr-3">
              <DocSearch index={index} />
              <div className="mt-7">
                <DocsSidebar />
              </div>
            </div>
          </aside>

          {/* Content */}
          <div className="min-w-0">
            {/* Mobile top bar */}
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <MobileDocsNav />
              <div className="min-w-0 flex-1">
                <DocSearch index={index} />
              </div>
            </div>

            {children}
          </div>
        </div>
      </Container>
    </main>
  );
}
