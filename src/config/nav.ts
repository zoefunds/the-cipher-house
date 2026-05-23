export type NavLink = { label: string; href: string; external?: boolean };

export const navLinks: NavLink[] = [
  { label: "Home",      href: "/" },
  { label: "Ecosystem", href: "/#ecosystem" },
  { label: "Docs",      href: "/docs" },
  { label: "About",     href: "/#about" },
];

export const launchHref = "/#ecosystem";
