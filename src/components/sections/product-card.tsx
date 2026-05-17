"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { EcosystemApp } from "@/data/ecosystem";
import { fadeUp } from "@/animations/variants";
import { cn } from "@/lib/utils";

export function ProductCard({ app }: { app: EcosystemApp }) {
  const Icon = app.icon;
  return (
    <motion.a
      variants={fadeUp}
      href={app.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Launch ${app.name}`}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl glass p-6 sm:p-7 hover:shadow-[0_24px_60px_-24px_rgba(20,20,15,0.25)] transition-shadow"
    >
      {/* Accent sweep */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          "bg-gradient-to-br",
          app.accent,
        )}
      />

      {/* Soft top-corner glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full blur-3xl opacity-60 group-hover:opacity-100 transition-opacity"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,255,255,0.7), rgba(239,236,228,0))",
        }}
      />

      {/* Header row */}
      <div className="relative flex items-center justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--color-ink)] text-[var(--color-bone-100)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]">
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-bone-100)]/70 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] text-[var(--color-bone-700)]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {app.status}
        </span>
      </div>

      {/* Body — flex-1 pushes the footer to the bottom for perfect alignment */}
      <div className="relative mt-7 flex-1">
        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
          {app.name}
        </h3>
        <p className="mt-1.5 text-sm uppercase tracking-[0.16em] text-[var(--color-bone-600)]">
          {app.tagline}
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
          {app.description}
        </p>
      </div>

      {/* Footer row — always sits at the bottom, perfectly aligned across cards */}
      <div className="relative mt-8 flex items-center justify-between gap-4 border-t border-[var(--color-bone-300)]/70 pt-5">
        <span className="text-xs uppercase tracking-[0.22em] text-[var(--color-bone-600)] truncate">
          cipherhouse / {app.id}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[var(--color-ink)] px-3.5 py-2 text-xs font-medium text-[var(--color-bone-100)] transition-colors group-hover:bg-[var(--color-ink-soft)]">
          Launch app
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.a>
  );
}
