import { Background } from "@/components/layout/background";
import { Hero } from "@/components/sections/hero";

export default function HomePage() {
  return (
    <main className="relative">
      <Background />
      <Hero />

      {/* Placeholder anchor — real Ecosystem section arrives in Phase 6 */}
      <section
        id="ecosystem"
        className="min-h-[40vh] grid place-items-center pb-32"
        aria-label="Ecosystem"
      >
        <div className="glass rounded-2xl px-6 py-3 text-sm text-[var(--color-ink-soft)]">
          Ecosystem cards land in Phase 6.
        </div>
      </section>
    </main>
  );
}
