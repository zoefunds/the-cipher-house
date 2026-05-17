# The Cipher House

The unifying ecosystem dashboard for **Cipher Market**, **Blind Auction**, and **Cipher Lend** — a premium home for confidential, verifiable, on-chain finance.

Live ecosystem apps:

- Cipher Market — https://cipher-market-demo.vercel.app/
- Blind Auction — https://blind-auction-demo.vercel.app/
- Cipher Lend  — https://cipher-lend-demo.vercel.app/

## Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4** (CSS-first `@theme` tokens)
- **Framer Motion**
- **lucide-react**

## Scripts

```bash
npm run dev     # local dev at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
Project structure
src/
  animations/    # framer motion variants
  app/           # next.js app router (layout, page, sitemap, robots, manifest)
  components/
    layout/      # navbar, footer, background, logo
    sections/    # hero, ecosystem, about, product-card
    ui/          # container, section-header, scroll-to-top
  config/        # site + nav config
  data/          # ecosystem data
  hooks/         # custom hooks
  lib/           # utils (cn)
  types/         # shared types
Theme
Brand color: #efece4. All theme tokens live in src/app/globals.css under Tailwind v4 @theme directives.
