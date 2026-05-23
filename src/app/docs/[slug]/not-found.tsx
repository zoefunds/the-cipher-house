import Link from "next/link";
import { FileQuestion, ArrowLeft } from "lucide-react";

export default function DocNotFound() {
  return (
    <div className="flex max-w-3xl flex-col items-center gap-5 rounded-3xl glass px-6 py-20 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--color-ink)] text-[var(--color-bone-100)]">
        <FileQuestion className="h-6 w-6" strokeWidth={1.75} />
      </div>
      <h1 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
        Page not found
      </h1>
      <p className="max-w-md text-[15px] leading-relaxed text-[var(--color-bone-700)]">
        The documentation page you are looking for does not exist or may have moved.
        Use the sidebar or search to find what you need.
      </p>
      <Link
        href="/docs"
        className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-[var(--color-bone-100)] hover:bg-[var(--color-ink-soft)] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to documentation
      </Link>
    </div>
  );
}
