"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Rocket, Layers, ShieldCheck, BookOpen } from "lucide-react";

import { getSections, docHref } from "@/lib/docs";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  overview: LayoutGrid,
  rocket: Rocket,
  layers: Layers,
  shield: ShieldCheck,
  book: BookOpen,
};

export function DocsSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const sections = getSections();

  return (
    <nav className="flex flex-col gap-7" aria-label="Documentation">
      {sections.map((section) => {
        const Icon = iconMap[section.icon] ?? LayoutGrid;
        return (
          <div key={section.title}>
            <div className="flex items-center gap-2 px-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-bone-600)]">
              <Icon className="h-3.5 w-3.5" strokeWidth={2} />
              {section.title}
            </div>
            <ul className="mt-2 flex flex-col">
              {section.pages.map((page) => {
                const href = docHref(page.slug);
                const active = pathname === href;
                return (
                  <li key={page.slug}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "block rounded-lg px-3 py-2 text-[14px] transition-colors",
                        active
                          ? "bg-[var(--color-ink)] text-[var(--color-bone-100)] font-medium"
                          : "text-[var(--color-ink-soft)] hover:bg-[var(--color-bone-100)]/70 hover:text-[var(--color-ink)]",
                      )}
                    >
                      {page.title}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
