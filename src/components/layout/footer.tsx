import Link from "next/link";
import { Send, Code2, BookOpen } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Logo } from "./logo";
import { ecosystem } from "@/data/ecosystem";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-12 border-t border-[var(--color-bone-300)]/70">
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--color-bone-700)]">
              {siteConfig.description}
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[var(--color-bone-700)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              All systems operational
            </span>
          </div>

          {/* Ecosystem */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-bone-600)]">
              Ecosystem
            </h4>
            <ul className="mt-4 space-y-2.5">
              {ecosystem.map((app) => (
                <li key={app.id}>
                  <a
                    href={app.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] transition-colors"
                  >
                    {app.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-bone-600)]">
              Resources
            </h4>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="#about"
                  className="text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="#ecosystem"
                  className="text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] transition-colors"
                >
                  Ecosystem
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.links.docs}
                  className="text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] transition-colors"
                >
                  Docs
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="md:col-span-2">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-bone-600)]">
              Social
            </h4>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={siteConfig.links.twitter}
                  className="inline-flex items-center gap-2 text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] transition-colors"
                >
                  <Send className="h-4 w-4" /> Twitter / X
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.github}
                  className="inline-flex items-center gap-2 text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] transition-colors"
                >
                  <Code2 className="h-4 w-4" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.docs}
                  className="inline-flex items-center gap-2 text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] transition-colors"
                >
                  <BookOpen className="h-4 w-4" /> Docs
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[var(--color-bone-300)]/70 pt-6">
          <p className="text-xs text-[var(--color-bone-700)]">
            © {year} {siteConfig.name}. Crafted for the confidential web.
          </p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-bone-600)]">
            v0.1 · Mainnet of one
          </p>
        </div>
      </Container>
    </footer>
  );
}
