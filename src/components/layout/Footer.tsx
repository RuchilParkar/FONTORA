import Link from "next/link";
import { BrandMark } from "@/components/layout/BrandMark";
import { Container } from "@/components/ui/Container";
import { FOOTER_LINK_GROUPS, SITE_TAGLINE } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface/60">
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <BrandMark />
            <p className="mt-4 max-w-sm text-sm leading-6 text-ink-secondary">
              {SITE_TAGLINE} A quiet editorial space for previewing Unicode
              character styles and exploring real web typography.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7 md:justify-items-end">
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.heading} className="w-full md:w-auto">
                <h2 className="text-xs font-medium text-ink-muted">
                  {group.heading}
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-ink-secondary transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 FONTORA. Crafted for thoughtful typography.</p>
          <p className="font-mono">Editorial Type & Unicode Studio · SIL OFL-1.1</p>
        </div>
      </Container>
    </footer>
  );
}
