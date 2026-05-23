import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({
  section,
  title,
}: {
  section: string;
  title: string;
}) {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Docs", href: "/docs" },
    { label: section },
    { label: title },
  ];

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-[var(--color-bone-600)]">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={i} className="flex items-center gap-1.5">
              {c.href && !last ? (
                <Link href={c.href} className="hover:text-[var(--color-ink)] transition-colors">
                  {c.label}
                </Link>
              ) : (
                <span className={last ? "text-[var(--color-ink)] font-medium" : ""}>
                  {c.label}
                </span>
              )}
              {!last && <ChevronRight className="h-3.5 w-3.5 text-[var(--color-bone-500)]" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
