import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="The Cipher House — home"
      className={cn(
        "group inline-flex items-center gap-2.5",
        className,
      )}
    >
      <span
        aria-hidden
        className="relative grid h-8 w-8 place-items-center rounded-xl bg-[var(--color-ink)] text-[var(--color-bone-100)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
      >
        <span className="absolute inset-1 rounded-lg border border-[var(--color-bone-400)]/30" />
        <span className="text-[11px] font-semibold tracking-[0.18em]">CH</span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-[15px] font-semibold tracking-tight text-[var(--color-ink)]">
          The Cipher House
        </span>
        <span className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-[var(--color-bone-600)]">
          Ecosystem
        </span>
      </span>
    </Link>
  );
}
