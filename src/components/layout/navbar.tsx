"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { Logo } from "./logo";
import { navLinks, launchHref } from "@/config/nav";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(href + "/");
}

export function Navbar() {
  const scrolled = useScrolled(12);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
          <nav
            className={cn(
              "flex items-center justify-between rounded-2xl px-3 sm:px-4 py-2.5 transition-all duration-300",
              scrolled
                ? "glass-strong shadow-[0_8px_30px_-12px_rgba(20,20,15,0.18)]"
                : "bg-transparent",
            )}
            aria-label="Primary"
          >
            <Logo />

            {/* Desktop links */}
            <ul className="hidden md:flex items-center gap-1">
              {navLinks.map((l) => {
                const active = isActive(pathname, l.href);
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded-xl px-3.5 py-2 text-sm transition-colors",
                        active
                          ? "bg-[var(--color-bone-100)]/70 text-[var(--color-ink)] font-medium"
                          : "text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] hover:bg-[var(--color-bone-100)]/60",
                      )}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-2">
              <Link
                href={launchHref}
                className="group inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-ink)] px-4 py-2 text-sm font-medium text-[var(--color-bone-100)] hover:bg-[var(--color-ink-soft)] transition-colors"
              >
                Launch Apps
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Mobile trigger */}
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl glass"
            >
              <Menu className="h-5 w-5 text-[var(--color-ink)]" />
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-[var(--color-ink)]/30 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              className="absolute right-0 top-0 h-dvh w-[88%] max-w-sm glass-strong border-l border-[var(--color-bone-300)] p-6 flex flex-col"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl hover:bg-[var(--color-bone-100)]/70"
                >
                  <X className="h-5 w-5 text-[var(--color-ink)]" />
                </button>
              </div>

              <ul className="mt-8 flex flex-col gap-1">
                {navLinks.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 text-lg text-[var(--color-ink)] hover:bg-[var(--color-bone-100)]/70"
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <Link
                  href={launchHref}
                  onClick={() => setOpen(false)}
                  className="group inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--color-ink)] px-5 py-3 text-sm font-medium text-[var(--color-bone-100)]"
                >
                  Launch Apps
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <p className="mt-3 text-[11px] uppercase tracking-[0.22em] text-[var(--color-bone-600)] text-center">
                  The Cipher House · Ecosystem
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
