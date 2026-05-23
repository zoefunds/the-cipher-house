"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PanelLeft, X } from "lucide-react";

import { DocsSidebar } from "./docs-sidebar";

export function MobileDocsNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 rounded-xl glass px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
      >
        <PanelLeft className="h-4 w-4" />
        Browse docs
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.button
              aria-label="Close navigation"
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-[var(--color-ink)]/35 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              className="absolute left-0 top-0 h-dvh w-[86%] max-w-xs glass-strong border-r border-[var(--color-bone-300)] p-5 overflow-y-auto"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-bone-600)]">
                  Documentation
                </span>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl hover:bg-[var(--color-bone-100)]/70"
                >
                  <X className="h-5 w-5 text-[var(--color-ink)]" />
                </button>
              </div>
              <DocsSidebar onNavigate={() => setOpen(false)} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
