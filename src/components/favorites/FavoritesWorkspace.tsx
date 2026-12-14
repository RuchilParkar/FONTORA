"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Trash2 } from "lucide-react";
import { StyleResultCard } from "@/components/generator/StyleResultCard";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { useFavoriteStyles } from "@/hooks/useFavoriteStyles";
import {
  transformStyles,
  UNICODE_STYLE_REGISTRY,
} from "@/lib/unicode/registry";
import type { UnicodeStyleDefinition } from "@/types/generator";

const DEFAULT_FAVORITES_PREVIEW = "Your words. Your typography. Your style.";

export function FavoritesWorkspace() {
  const [previewText, setPreviewText] = useState<string>(
    DEFAULT_FAVORITES_PREVIEW
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string>("");

  const { favoriteIds, favoriteCount, toggleFavorite, clearFavorites } =
    useFavoriteStyles();

  const favoriteStyles = useMemo(
    () =>
      UNICODE_STYLE_REGISTRY.filter((style) => favoriteIds.has(style.id)),
    [favoriteIds]
  );

  const transformedFavorites = useMemo(
    () => transformStyles(favoriteStyles, previewText),
    [favoriteStyles, previewText]
  );

  const hasInput = previewText.length > 0;

  async function handleCopy(style: UnicodeStyleDefinition, value: string) {
    if (!hasInput) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(style.id);
      setAnnouncement(`Copied ${style.name} text to clipboard.`);
      window.setTimeout(() => {
        setCopiedId((current) => (current === style.id ? null : current));
      }, 1800);
    } catch {
      setAnnouncement("Clipboard permission unavailable in this browser.");
    }
  }

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-accent">
              Saved Collection · LocalStorage
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-ink sm:text-5xl leading-[1.08]">
              Favorite Styles
            </h1>
            <p className="mt-4 text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
              Bookmarked Unicode styles saved directly in your browser. Real
              typeface favorites will join this space in the next milestone.
            </p>
          </div>

          {favoriteCount > 0 ? (
            <Button variant="secondary" size="md" onClick={clearFavorites}>
              <Trash2 className="h-4 w-4" strokeWidth={1.5} />
              Clear Favorites ({favoriteCount})
            </Button>
          ) : null}
        </div>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>

        {favoriteCount === 0 ? (
          <Card padding="lg" className="mt-10 max-w-2xl">
            <h2 className="font-serif text-2xl font-medium text-ink">
              No saved styles yet
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-secondary">
              Browse the Unicode Text Generator and click the heart icon on any
              style to bookmark it here for instant access.
            </p>
            <div className="mt-6">
              <ButtonLink href="/generator" variant="primary" size="md">
                Open Unicode Generator
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </ButtonLink>
            </div>
          </Card>
        ) : (
          <>
            <Card padding="md" className="mt-8">
              <label
                htmlFor="favorites-preview-input"
                className="text-sm font-medium text-ink"
              >
                Preview phrase across saved styles
              </label>
              <input
                id="favorites-preview-input"
                type="text"
                value={previewText}
                onChange={(event) => setPreviewText(event.target.value)}
                placeholder="Type phrase to preview..."
                className="mt-2 h-11 w-full rounded-lg border border-border-strong bg-canvas px-4 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />
            </Card>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
              {transformedFavorites.map((item) => (
                <StyleResultCard
                  key={item.style.id}
                  style={item.style}
                  output={item.output}
                  hasInput={hasInput}
                  isCopied={copiedId === item.style.id}
                  isFavorite
                  onCopy={handleCopy}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          </>
        )}
      </Container>
    </section>
  );
}
