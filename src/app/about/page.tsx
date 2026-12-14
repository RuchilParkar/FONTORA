import type { Metadata } from "next";
import { ArrowRight, FileText } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FONT_REGISTRY } from "@/lib/fonts/registry";
import { createPageMetadata } from "@/lib/seo";
import { SYMBOL_LIBRARY } from "@/lib/tools/symbols";
import { UNICODE_STYLE_REGISTRY } from "@/lib/unicode/registry";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Editorial philosophy, SIL Open Font License transparency, and Unicode compatibility notes behind FONTORA.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium text-accent">
            Editorial Philosophy · Free & Open
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-ink sm:text-5xl leading-[1.08]">
            About FONTORA
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
            FONTORA is a calm, client-side typography workspace built around a
            simple idea: the way words are set changes how they land. No
            accounts, no subscriptions, and no noisy clutter.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card padding="md">
            <p className="font-mono text-xs text-ink-muted">Unicode Engine</p>
            <p className="mt-2 font-serif text-3xl font-medium text-ink tabular-nums">
              {UNICODE_STYLE_REGISTRY.length} styles
            </p>
            <p className="mt-2 text-sm leading-6 text-ink-secondary">
              Code-point and grapheme-safe transformations across 14 categories,
              preserving accents and multi-codepoint emojis.
            </p>
          </Card>

          <Card padding="md">
            <p className="font-mono text-xs text-ink-muted">Open-Source Library</p>
            <p className="mt-2 font-serif text-3xl font-medium text-ink tabular-nums">
              {FONT_REGISTRY.length} typefaces
            </p>
            <p className="mt-2 text-sm leading-6 text-ink-secondary">
              Curated real web fonts loaded lazily with{" "}
              <code className="rounded bg-surface-subtle px-1 py-0.5 font-mono text-xs">
                font-display: swap
              </code>{" "}
              and direct SIL OFL-1.1 downloads.
            </p>
          </Card>

          <Card padding="md">
            <p className="font-mono text-xs text-ink-muted">Utility Suite</p>
            <p className="mt-2 font-serif text-3xl font-medium text-ink tabular-nums">
              {SYMBOL_LIBRARY.length}+ glyphs
            </p>
            <p className="mt-2 text-sm leading-6 text-ink-secondary">
              Includes Bio Styler, Gaming Name Generator, Symbols & Kaomoji
              Library, Font Pairing Tool, and LocalStorage Favorites.
            </p>
          </Card>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card padding="lg">
            <Badge>Compatibility & Accessibility</Badge>
            <h2 className="mt-4 font-serif text-2xl font-medium text-ink">
              Using Unicode styles responsibly
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink-secondary">
              Unicode text styles rely on Mathematical Alphanumeric Symbols and
              combining diacritics rather than font files. While portable across
              plain-text fields, some older devices lack certain blocks, and
              screen readers may announce mathematical glyphs individually.
            </p>
            <p className="mt-3 text-sm leading-6 text-ink-secondary">
              For headings, body copy, and accessible interfaces, choose real
              web typefaces from the Font Explorer and Font Pairing Tool.
            </p>
          </Card>

          <Card padding="lg">
            <Badge variant="accent">SIL OFL-1.1</Badge>
            <h2 className="mt-4 font-serif text-2xl font-medium text-ink">
              Verified open-source licensing
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink-secondary">
              Every typeface in FONTORA&apos;s Real Font Explorer is distributed
              under the SIL Open Font License 1.1 with verified designer
              attribution, exact available weights, and direct local font files.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href="/fonts/OFL-1.1.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors duration-150 hover:text-accent"
              >
                <FileText className="h-4 w-4" strokeWidth={1.5} />
                Read SIL OFL-1.1 License
              </a>
            </div>
          </Card>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ButtonLink href="/generator" variant="primary" size="md">
            Open Unicode Generator
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </ButtonLink>
          <ButtonLink href="/fonts" variant="secondary" size="md">
            Explore Real Fonts
          </ButtonLink>
          <ButtonLink href="/font-pairing" variant="secondary" size="md">
            Try Font Pairing
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
