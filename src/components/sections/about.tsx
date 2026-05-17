"use client";

import { motion } from "framer-motion";
import { Lock, BadgeCheck, Network } from "lucide-react";

import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { fadeUp, stagger } from "@/animations/variants";

const pillars = [
  {
    icon: Lock,
    title: "Confidential by design",
    body: "Order flow, bids and positions stay private until the protocol decides otherwise — never leaked, never front-run.",
  },
  {
    icon: BadgeCheck,
    title: "Verifiable, not promised",
    body: "Every settlement is provable on-chain. Privacy without sacrificing the audit trail that makes finance trustworthy.",
  },
  {
    icon: Network,
    title: "One ecosystem",
    body: "Cipher Market, Blind Auction and Cipher Lend share the same primitives, the same identity, and the same home.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 scroll-mt-24"
      aria-label="About"
    >
      <Container>
        <SectionHeader
          eyebrow="The Thesis"
          title="A house built around privacy that proves itself."
          description="The Cipher House is the front door to a confidential financial stack — three apps, one philosophy, designed to bring private markets on-chain without compromise."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6"
        >
          {pillars.map(({ icon: Icon, title, body }) => (
            <motion.article
              key={title}
              variants={fadeUp}
              className="relative overflow-hidden rounded-3xl glass p-6 sm:p-7"
            >
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[var(--color-ink)] text-[var(--color-bone-100)]">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight text-[var(--color-ink)]">
                {title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
                {body}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
