"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useScrolled } from "@/hooks/use-scrolled";

export function ScrollToTop() {
  const visible = useScrolled(600);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full glass-strong shadow-[0_8px_30px_-12px_rgba(20,20,15,0.25)] hover:bg-[var(--color-bone-100)]/90 transition-colors"
        >
          <ArrowUp className="h-4.5 w-4.5 text-[var(--color-ink)]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
