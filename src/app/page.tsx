import { Background } from "@/components/layout/background";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  return (
    <main className="relative">
      <Background />
      <section className="min-h-dvh flex flex-col items-center justify-center px-6 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-bone-700)]">
          Ecosystem · v0.1
        </p>
        <h1 className="mt-6 text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[var(--color-ink)]">
          {siteConfig.name}
        </h1>
        <p className="mt-6 max-w-xl text-base sm:text-lg text-[var(--color-bone-700)]">
          {siteConfig.tagline}
        </p>
        <div className="mt-12 glass rounded-2xl px-6 py-3 text-sm text-[var(--color-ink-soft)]">
          Phase 3 placeholder · navbar, hero & ecosystem coming next.
        </div>
      </section>
    </main>
  );
}
