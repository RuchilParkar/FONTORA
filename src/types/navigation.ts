export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface FooterLinkGroup {
  heading: string;
  links: NavItem[];
}
