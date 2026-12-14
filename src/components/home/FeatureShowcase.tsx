import { ArrowRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FEATURE_PILLARS } from "@/lib/features";

function UnicodeSpecimenMockup() {
  const rows = [
    { label: "Serif Bold", code: "U+1D400", sample: "𝐄𝐝𝐢𝐭𝐨𝐫𝐢𝐚𝐥 𝐂𝐫𝐚𝐟𝐭" },
    { label: "Serif Italic", code: "U+1D434", sample: "𝐸𝑑𝑖𝑡𝑜𝑟𝑖𝑎𝑙 𝐶𝑟𝑎𝑓𝑡" },
    { label: "Monospace", code: "U+1D670", sample: "𝙴𝚍𝚒𝚝𝚘𝚛𝚒𝚊𝚕 𝙲𝚛𝚊𝚏𝚝" },
  ];

  return (
    <Card padding="md" className="bg-canvas">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <span className="text-xs font-medium text-ink-secondary">
          Plain-text output
        </span>
        <Badge>Unicode Plane 1</Badge>
      </div>
      <div className="mt-4 space-y-2.5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 rounded-lg border border-border bg-surface px-4 py-3"
          >
            <div>
              <p className="text-xs text-ink-muted">{row.label}</p>
              <p className="mt-0.5 text-base text-ink">{row.sample}</p>
            </div>
            <span className="font-mono text-xs text-ink-muted">{row.code}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function FontExplorerSpecimenMockup() {
  const weights = [
    { weight: "400", name: "Regular", className: "font-normal" },
    { weight: "500", name: "Medium", className: "font-medium" },
    { weight: "600", name: "Semibold", className: "font-semibold" },
  ];

  return (
    <Card padding="md" className="bg-canvas">
      <div className="flex items-center justify-between border-b border-border pb-3">
        <span className="text-xs font-medium text-ink-secondary">
          Type specimen sheet
        </span>
        <Badge variant="accent">Optical Serif</Badge>
      </div>
      <div className="mt-4 rounded-lg border border-border bg-surface p-5">
        <div className="flex items-baseline justify-between gap-4">
          <span className="font-serif text-5xl font-medium tracking-tight text-ink leading-none">
            Aa Bb Gg
          </span>
          <span className="font-mono text-xs text-ink-muted">
            x-height 512
          </span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-border pt-4">
          {weights.map((item) => (
            <div key={item.weight}>
              <p className="font-mono text-xs text-ink-muted tabular-nums">
                {item.weight}
              </p>
              <p className={`mt-1 font-serif text-sm text-ink ${item.className}`}>
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

export function FeatureShowcase() {
  const [unicodeFeature, fontExplorerFeature] = FEATURE_PILLARS;

  return (
    <section
      id="features"
      className="scroll-mt-20 border-b border-border py-16 sm:py-24"
    >
      <Container>
        <SectionHeader
          eyebrow="Core Capabilities"
          title="Two distinct ways to shape how text reads."
          description="Whether you need portable character styling for plain-text platforms or real web typefaces for structured design work, FONTORA separates each craft cleanly."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Card padding="lg" className="flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-xs font-medium text-accent">
                {unicodeFeature.eyebrow}
              </p>
              <h3 className="mt-3 font-serif text-2xl font-medium tracking-[-0.015em] text-ink sm:text-3xl">
                {unicodeFeature.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-ink-secondary sm:text-base sm:leading-7">
                {unicodeFeature.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {unicodeFeature.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={1.75}
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <UnicodeSpecimenMockup />
              <div>
                <ButtonLink
                  href={unicodeFeature.ctaHref}
                  variant="secondary"
                  size="md"
                >
                  {unicodeFeature.ctaLabel}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </ButtonLink>
              </div>
            </div>
          </Card>

          <Card padding="lg" className="flex flex-col justify-between gap-8">
            <div>
              <p className="font-mono text-xs font-medium text-accent">
                {fontExplorerFeature.eyebrow}
              </p>
              <h3 className="mt-3 font-serif text-2xl font-medium tracking-[-0.015em] text-ink sm:text-3xl">
                {fontExplorerFeature.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-ink-secondary sm:text-base sm:leading-7">
                {fontExplorerFeature.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {fontExplorerFeature.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-ink-secondary"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={1.75}
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <FontExplorerSpecimenMockup />
              <div>
                <ButtonLink
                  href={fontExplorerFeature.ctaHref}
                  variant="secondary"
                  size="md"
                >
                  {fontExplorerFeature.ctaLabel}
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </ButtonLink>
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
}
