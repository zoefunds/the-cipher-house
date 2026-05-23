import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { FlatPage } from "@/lib/docs";

export function DocPager({ prev, next }: { prev?: FlatPage; next?: FlatPage }) {
  if (!prev && !next) return null;
  return (
    <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[var(--color-bone-300)]/70 pt-8">
      {prev ? (
        <Link
          href={prev.href}
          className="group glass rounded-2xl p-5 transition-colors hover:bg-[var(--color-bone-100)]/80"
        >
          <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[var(--color-bone-600)]">
            <ArrowLeft className="h-3.5 w-3.5" /> Previous
          </span>
          <span className="mt-1.5 block text-base font-medium text-[var(--color-ink)]">
            {prev.title}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link
          href={next.href}
          className="group glass rounded-2xl p-5 text-right transition-colors hover:bg-[var(--color-bone-100)]/80 sm:col-start-2"
        >
          <span className="flex items-center justify-end gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[var(--color-bone-600)]">
            Next <ArrowRight className="h-3.5 w-3.5" />
          </span>
          <span className="mt-1.5 block text-base font-medium text-[var(--color-ink)]">
            {next.title}
          </span>
        </Link>
      )}
    </div>
  );
}
