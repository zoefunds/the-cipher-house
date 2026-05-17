"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, ShieldCheck, Layers } from "lucide-react";

import { Container } from "@/components/ui/container";
import { fadeUp, stagger } from "@/animations/variants";
import { ecosystem } from "@/data/ecosystem";

export function Hero() {
  return (
    <section
      id="top"
      className="relative pt-32 sm:pt-40 pb-20 sm:pb-28"
      aria-label="Hero"
    >
      <Container>
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[var(--color-bone-700)]">
              <span className="relative inline-flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              Confidential Ecosystem · Live
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="mt-7 max-w-4xl text-balance text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-semibold leading-[1.02] tracking-tight text-[var(--color-ink)]"
          >
            The unified home of{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-br from-[var(--color-ink)] via-[var(--color-bone-700)] to-[var(--color-bone-500)] bg-clip-text text-transparent">
                confidential finance
              </span>
              <span
                aria-hidden
                className="absolute -inset-x-2 -bottom-1 h-[6px] rounded-full bg-gradient-to-r from-transparent via-[var(--color-bone-400)]/50 to-transparent blur-md"
              />
            </span>
            .
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-2xl text-balance text-base sm:text-lg leading-relaxed text-[var(--color-bone-700)]"
          >
            The Cipher House is where Cipher Market, Blind Auction and Cipher Lend
            live together — a single, premium gateway into private, verifiable,
            on-chain finance.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Link
              href="#ecosystem"
              className="group inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-ink)] px-5 py-3 text-sm font-medium text-[var(--color-bone-100)] hover:bg-[var(--color-ink-soft)] transition-colors"
            >
              Explore ecosystem
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="#about"
              className="inline-flex items-center gap-1.5 rounded-xl glass px-5 py-3 text-sm font-medium text-[var(--color-ink)] hover:bg-[var(--color-bone-100)]/80 transition-colors"
            >
              Read the thesis
            </Link>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            variants={fadeUp}
            className="mt-14 sm:mt-20 grid w-full max-w-3xl grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <Stat
              icon={<Layers className="h-4 w-4" />}
              label="Apps in ecosystem"
              value={ecosystem.length.toString().padStart(2, "0")}
            />
            <Stat
              icon={<Sparkles className="h-4 w-4" />}
              label="Status"
              value="All live"
            />
            <Stat
              icon={<ShieldCheck className="h-4 w-4" />}
              label="Privacy"
              value="On-chain & verifiable"
            />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="glass rounded-2xl px-5 py-4 text-left">
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[var(--color-bone-600)]">
        {icon}
        {label}
      </div>
      <div className="mt-1.5 text-lg font-medium text-[var(--color-ink)]">
        {value}
      </div>
    </div>
  );
}
