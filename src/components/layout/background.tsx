"use client";

import { motion } from "framer-motion";

/**
 * Ambient page background:
 * - layered floating gradient orbs
 * - subtle grain overlay
 * - fixed full-viewport, sits behind all content
 */
export function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#f6f3ec_0%,#efece4_55%,#e4dfd1_100%)]" />

      {/* Orb 1 */}
      <motion.div
        className="absolute -top-32 -left-24 h-[40rem] w-[40rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(205,198,179,0.55), rgba(239,236,228,0))",
        }}
        animate={{ x: [0, 40, -20, 0], y: [0, 30, -10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Orb 2 */}
      <motion.div
        className="absolute top-1/3 -right-40 h-[44rem] w-[44rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(168,159,134,0.35), rgba(239,236,228,0))",
        }}
        animate={{ x: [0, -30, 20, 0], y: [0, -20, 30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Orb 3 */}
      <motion.div
        className="absolute bottom-[-10rem] left-1/4 h-[36rem] w-[36rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(228,223,209,0.7), rgba(239,236,228,0))",
        }}
        animate={{ x: [0, 20, -30, 0], y: [0, -25, 15, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grain */}
      <div
        className="absolute inset-0 opacity-[0.08] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%27160%27 height=%27160%27><filter id=%27n%27><feTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27 numOctaves=%272%27 stitchTiles=%27stitch%27/></filter><rect width=%27100%25%27 height=%27100%25%27 filter=%27url(%23n)%27 opacity=%270.6%27/></svg>\")",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_100%,transparent_60%,rgba(20,20,15,0.10)_100%)]" />
    </div>
  );
}
