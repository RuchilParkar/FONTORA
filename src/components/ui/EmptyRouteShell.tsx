import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

interface EmptyRouteShellProps {
  routeLabel: string;
  title: string;
  description: string;
  plannedScope: string[];
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function EmptyRouteShell({
  routeLabel,
  title,
  description,
  plannedScope,
  secondaryHref = "/#live-preview",
  secondaryLabel = "Try Homepage Preview",
}: EmptyRouteShellProps) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <Badge variant="accent">Foundation Route</Badge>
            <span className="font-mono text-xs text-ink-muted">
              {routeLabel}
            </span>
          </div>

          <h1 className="font-serif text-4xl font-medium tracking-[-0.02em] text-ink sm:text-5xl leading-[1.1]">
            {title}
          </h1>

          <p className="mt-5 text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
            {description}
          </p>

          <Card padding="md" className="mt-8">
            <h2 className="text-sm font-medium text-ink">
              Planned for upcoming milestone
            </h2>
            <ul className="mt-4 space-y-3 border-t border-border pt-4">
              {plannedScope.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-ink-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/" variant="primary" size="md">
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              Back to Home
            </ButtonLink>
            <ButtonLink href={secondaryHref} variant="secondary" size="md">
              {secondaryLabel}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
