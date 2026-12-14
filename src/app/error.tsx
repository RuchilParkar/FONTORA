"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("FONTORA runtime boundary error:", error);
  }, [error]);

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-xl">
          <p className="font-mono text-xs font-medium text-accent">
            Unexpected Error
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-ink sm:text-5xl leading-[1.1]">
            Something interrupted this view.
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-secondary">
            Your saved favorites in LocalStorage remain intact. You can retry
            rendering this page or return to the homepage.
          </p>

          <Card padding="md" className="mt-8 flex flex-wrap gap-3">
            <Button variant="primary" size="md" onClick={reset}>
              <RotateCcw className="h-4 w-4" strokeWidth={1.5} />
              Try again
            </Button>
            <ButtonLink href="/" variant="secondary" size="md">
              Back to Home
            </ButtonLink>
          </Card>
        </div>
      </Container>
    </section>
  );
}
