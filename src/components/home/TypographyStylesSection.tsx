import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TYPOGRAPHY_STYLE_GUIDES } from "@/lib/typography-styles";

export function TypographyStylesSection() {
  return (
    <section id="styles" className="scroll-mt-20 py-16 sm:py-24">
      <Container>
        <SectionHeader
          eyebrow="Typography Primer"
          title="An introduction to typography styles."
          description="Before choosing a font or Unicode transformation, understand the voice each classification brings to your words."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TYPOGRAPHY_STYLE_GUIDES.map((style) => (
            <Card
              key={style.id}
              padding="md"
              className="flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
                  <span
                    aria-hidden="true"
                    className={`${style.specimenFontClass} text-4xl text-ink leading-none`}
                  >
                    {style.specimenGlyph}
                  </span>
                  <span className="font-mono text-xs text-ink-muted text-right">
                    {style.traits}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-medium text-ink">
                  {style.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-ink-secondary">
                  {style.description}
                </p>

                <p
                  className={`mt-4 rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-sm text-ink ${style.specimenFontClass}`}
                >
                  {style.sampleLine}
                </p>
              </div>

              <div className="mt-5 border-t border-border pt-3.5 text-xs text-ink-muted">
                <span className="font-medium text-ink-secondary">
                  Best for:
                </span>{" "}
                {style.bestFor}
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
