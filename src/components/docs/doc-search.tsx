"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, CornerDownLeft, FileText, SearchX } from "lucide-react";

import type { SearchDoc } from "@/lib/docs";
import { cn } from "@/lib/utils";

export function DocSearch({ index }: { index: SearchDoc[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 40);
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => { document.body.style.overflow = prev; };
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 6);
    return index
      .map((d) => {
        let score = 0;
        if (d.title.toLowerCase().includes(q)) score += 5;
        if (d.section.toLowerCase().includes(q)) score += 2;
        if (d.description.toLowerCase().includes(q)) score += 2;
        if (d.text.includes(q)) score += 1;
        return { d, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((r) => r.d);
  }, [query, index]);

  useEffect(() => setActive(0), [query]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === "Enter" && results[active]) { e.preventDefault(); go(results[active].href); }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group flex w-full items-center gap-2.5 rounded-xl glass px-3.5 py-2.5 text-sm text-[var(--color-bone-600)] hover:bg-[var(--color-bone-100)]/80 transition-colors"
      >
        <Search className="h-4 w-4" />
        <span className="flex-1 text-left">Search docs</span>
        <kbd className="hidden sm:inline-flex items-center gap-0.5 rounded-md border border-[var(--color-bone-400)]/50 bg-[var(--color-bone-100)]/60 px-1.5 py-0.5 text-[10px] font-medium text-[var(--color-bone-700)]">
          ⌘K
        </kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-start justify-center p-4 pt-[12vh]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.button
              aria-label="Close search"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-[var(--color-ink)]/35 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search documentation"
              className="relative w-full max-w-xl overflow-hidden rounded-2xl glass-strong shadow-[0_30px_80px_-30px_rgba(20,20,15,0.5)]"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.18 }}
            >
              <div className="flex items-center gap-3 border-b border-[var(--color-bone-300)]/70 px-4">
                <Search className="h-4.5 w-4.5 text-[var(--color-bone-600)]" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onInputKey}
                  placeholder="Search the documentation"
                  className="w-full bg-transparent py-4 text-[15px] text-[var(--color-ink)] placeholder:text-[var(--color-bone-500)] focus:outline-none"
                />
              </div>

              <div className="max-h-[52vh] overflow-y-auto p-2">
                {results.length === 0 ? (
                  <div className="flex flex-col items-center gap-3 px-6 py-12 text-center">
                    <SearchX className="h-7 w-7 text-[var(--color-bone-500)]" strokeWidth={1.5} />
                    <p className="text-sm font-medium text-[var(--color-ink)]">
                      No results for &ldquo;{query}&rdquo;
                    </p>
                    <p className="text-[13px] text-[var(--color-bone-600)]">
                      Try a different term, or browse the sidebar.
                    </p>
                  </div>
                ) : (
                  <ul className="flex flex-col">
                    {results.map((r, i) => (
                      <li key={r.href}>
                        <button
                          type="button"
                          onMouseEnter={() => setActive(i)}
                          onClick={() => go(r.href)}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors",
                            i === active ? "bg-[var(--color-ink)] text-[var(--color-bone-100)]" : "hover:bg-[var(--color-bone-100)]/70",
                          )}
                        >
                          <FileText className={cn("h-4 w-4 shrink-0", i === active ? "text-[var(--color-bone-100)]" : "text-[var(--color-bone-600)]")} />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-medium">{r.title}</span>
                            <span className={cn("block truncate text-[12px]", i === active ? "text-[var(--color-bone-300)]" : "text-[var(--color-bone-600)]")}>
                              {r.section} · {r.description}
                            </span>
                          </span>
                          {i === active && <CornerDownLeft className="h-3.5 w-3.5 shrink-0" />}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
