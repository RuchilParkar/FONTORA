import { ArrowRight } from "lucide-react";
import { LiveTypePreview } from "@/components/home/LiveTypePreview";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  return (
    <section className="border-b border-border py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-accent">
              FONTORA · Typography Studio
            </p>

            <h1 className="mt-4 font-serif text-4xl font-medium tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.5rem] leading-[1.06]">
              Make every word feel different.
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
              Your words. Your typography. Your style. Preview expressive
              Unicode character sets and inspect curated web typefaces in one
              calm, distraction-free workspace.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink href="/generator" variant="primary" size="lg">
                Open Generator
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </ButtonLink>
              <ButtonLink href="/fonts" variant="secondary" size="lg">
                Explore Fonts
              </ButtonLink>
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-4 border-t border-border pt-6 sm:grid-cols-3 sm:gap-6">
              <div>
                <dt className="text-xs text-ink-muted">Workspace</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-ink">
                  Zero signup
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Engines</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-ink">
                  Unicode + Fonts
                </dd>
              </div>
              <div>
                <dt className="text-xs text-ink-muted">Focus</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-ink">
                  Pure type craft
                </dd>
              </div>
            </dl>
          </div>

          <div id="live-preview" className="scroll-mt-24 lg:col-span-7">
            <LiveTypePreview />
          </div>
        </div>
      </Container>
    </section>
  );
}
