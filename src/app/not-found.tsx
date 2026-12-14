import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

export default function NotFoundPage() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-xl">
          <p className="font-mono text-xs font-medium text-accent">404 · Page Not Found</p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-ink sm:text-5xl leading-[1.1]">
            This specimen sheet does not exist.
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-secondary">
            The page or typeface you requested could not be found. Return to the
            homepage or open one of FONTORA&apos;s typography tools below.
          </p>

          <Card padding="md" className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              Back to Home
            </ButtonLink>
            <ButtonLink href="/fonts" variant="secondary" size="md">
              Real Font Explorer
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
            <ButtonLink href="/generator" variant="secondary" size="md">
              Unicode Generator
            </ButtonLink>
          </Card>
        </div>
      </Container>
    </section>
  );
}
