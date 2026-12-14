import type { FooterLinkGroup, NavItem } from "@/types/navigation";

export const SITE_TAGLINE = "Your words. Your typography. Your style.";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Generator", href: "/generator" },
  { label: "Fonts", href: "/fonts" },
  { label: "Favorites", href: "/favorites" },
  { label: "About", href: "/about" },
];

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    heading: "Workspace",
    links: PRIMARY_NAV_ITEMS,
  },
  {
    heading: "On this page",
    links: [
      { label: "Live Preview", href: "/#live-preview" },
      { label: "Core Tools", href: "/#features" },
      { label: "Typography Styles", href: "/#styles" },
    ],
  },
];
