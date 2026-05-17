"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { ProductCard } from "./product-card";
import { ecosystem } from "@/data/ecosystem";
import { stagger } from "@/animations/variants";

export function Ecosystem() {
  return (
    <section
      id="ecosystem"
      className="relative py-24 sm:py-32 scroll-mt-24"
      aria-label="Ecosystem"
    >
      <Container>
        <SectionHeader
          eyebrow="The Ecosystem"
          title="Three apps. One confidential home."
          description="Every Cipher House app is built on the same principle — privacy that is verifiable, not promised. Step inside any of them from here."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
        >
          {ecosystem.map((app) => (
            <ProductCard key={app.id} app={app} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
