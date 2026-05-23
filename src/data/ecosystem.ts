import type { LucideIcon } from "lucide-react";
import { LineChart, Gavel, Landmark } from "lucide-react";

export type EcosystemApp = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  href: string;
  icon: LucideIcon;
  accent: string;
  status: "Live" | "Beta" | "Soon";
};

export const ecosystem: EcosystemApp[] = [
  {
    id: "cipher-market",
    name: "Cipher Market",
    tagline: "Confidential prediction market.",
    description:
      "Predict crypto and real world events by buying private YES or NO shares, resolved and settled onchain.",
    href: "https://cipher-market-demo.vercel.app/",
    icon: LineChart,
    accent: "from-amber-200/40 via-stone-200/30 to-transparent",
    status: "Live",
  },
  {
    id: "blind-auction",
    name: "Blind Auction",
    tagline: "Sealed bid auctions, fairly settled.",
    description:
      "Run truly private auctions where bids stay hidden until reveal, with no front running and no leaks.",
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
      "Supply and borrow with confidential positions, transparent risk and onchain proofs.",
    href: "https://cipher-lend-demo.vercel.app/",
    icon: Landmark,
    accent: "from-emerald-200/40 via-stone-200/30 to-transparent",
    status: "Live",
  },
];
