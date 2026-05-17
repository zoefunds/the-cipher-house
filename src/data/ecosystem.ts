import type { LucideIcon } from "lucide-react";
import { Store, Gavel, Landmark } from "lucide-react";

export type EcosystemApp = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  href: string;
  icon: LucideIcon;
  accent: string; // tailwind-friendly gradient stops
  status: "Live" | "Beta" | "Soon";
};

export const ecosystem: EcosystemApp[] = [
  {
    id: "cipher-market",
    name: "Cipher Market",
    tagline: "Confidential on-chain marketplace.",
    description:
      "Trade and discover assets with private order flow, sealed bids and verifiable settlement.",
    href: "https://cipher-market-demo.vercel.app/",
    icon: Store,
    accent: "from-amber-200/40 via-stone-200/30 to-transparent",
    status: "Live",
  },
  {
    id: "blind-auction",
    name: "Blind Auction",
    tagline: "Sealed-bid auctions, fairly settled.",
    description:
      "Run truly private auctions where bids stay hidden until reveal — no front-running, no leaks.",
    href: "https://blind-auction-demo.vercel.app/",
    icon: Gavel,
    accent: "from-rose-200/40 via-stone-200/30 to-transparent",
    status: "Live",
  },
  {
    id: "cipher-lend",
    name: "Cipher Lend",
    tagline: "Private lending and borrowing.",
    description:
      "Supply and borrow with confidential positions, transparent risk and on-chain proofs.",
    href: "https://cipher-lend-demo.vercel.app/",
    icon: Landmark,
    accent: "from-emerald-200/40 via-stone-200/30 to-transparent",
    status: "Live",
  },
];
