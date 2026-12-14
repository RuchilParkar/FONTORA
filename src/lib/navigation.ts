import type { FooterLinkGroup, NavItem } from "@/types/navigation";

export const SITE_TAGLINE = "Your words. Your typography. Your style.";

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Generator", href: "/generator" },
  { label: "Fonts", href: "/fonts" },
  { label: "Favorites", href: "/favorites" },
  { label: "About", href: "/about" },
];

export const TOOL_NAV_ITEMS: NavItem[] = [
  {
    label: "Instagram Bio Styler",
    href: "/bio-styler",
    description: "Multi-line bio editor, Unicode styles, and templates",
  },
  {
    label: "Gaming Name Generator",
    href: "/username-generator",
    description: "Styled gamer tags with prefixes, symbols, and categories",
  },
  {
    label: "Symbols & Kaomoji",
    href: "/symbols",
    description: "Searchable symbols, separators, and kaomoji library",
  },
  {
    label: "Font Pairing Tool",
    href: "/font-pairing",
    description: "Pair heading and body typefaces with live controls",
  },
];

export const FOOTER_LINK_GROUPS: FooterLinkGroup[] = [
  {
    heading: "Workspace",
    links: PRIMARY_NAV_ITEMS,
  },
  {
    heading: "Tools",
    links: TOOL_NAV_ITEMS,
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
