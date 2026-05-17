export const siteConfig = {
  name: "The Cipher House",
  shortName: "Cipher House",
  tagline: "The unified home of the Cipher ecosystem.",
  description:
    "The Cipher House is the unifying ecosystem dashboard for Cipher Market, Blind Auction, and Cipher Lend — a premium home for confidential, on-chain finance.",
  url: "https://the-cipher-house.vercel.app",
  ogImage: "/assets/og.png",
  brand: {
    primary: "#efece4",
  },
  links: {
    twitter: "#",
    github: "#",
    docs: "#",
  },
} as const;

export type SiteConfig = typeof siteConfig;
