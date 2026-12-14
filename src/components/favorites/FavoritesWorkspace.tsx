"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Trash2 } from "lucide-react";
import { FontPreviewCard } from "@/components/fonts/FontPreviewCard";
import { StyleResultCard } from "@/components/generator/StyleResultCard";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { useFavoriteFonts } from "@/hooks/useFavoriteFonts";
import { useFavoriteStyles } from "@/hooks/useFavoriteStyles";
import { FONT_REGISTRY } from "@/lib/fonts/registry";
import {
  transformStyles,
  UNICODE_STYLE_REGISTRY,
} from "@/lib/unicode/registry";
import type { UnicodeStyleDefinition } from "@/types/generator";

const DEFAULT_FAVORITES_PREVIEW = "Your words. Your typography. Your style.";

type FavoritesTab = "all" | "fonts" | "unicode";

export function FavoritesWorkspace() {
  const [previewText, setPreviewText] = useState<string>(
    DEFAULT_FAVORITES_PREVIEW
  );
  const [activeTab, setActiveTab] = useState<FavoritesTab>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string>("");

  const {
    favoriteIds: favoriteStyleIds,
    favoriteCount: styleFavoriteCount,
    toggleFavorite: toggleStyleFavorite,
    clearFavorites: clearStyleFavorites,
  } = useFavoriteStyles();

  const {
    favoriteIds: favoriteFontIds,
    favoriteCount: fontFavoriteCount,
    toggleFavorite: toggleFontFavorite,
    clearFavorites: clearFontFavorites,
  } = useFavoriteFonts();

  const favoriteStyles = useMemo(
    () =>
      UNICODE_STYLE_REGISTRY.filter((style) => favoriteStyleIds.has(style.id)),
    [favoriteStyleIds]
  );

  const favoriteFonts = useMemo(
    () => FONT_REGISTRY.filter((font) => favoriteFontIds.has(font.id)),
    [favoriteFontIds]
  );

  const transformedFavorites = useMemo(
    () => transformStyles(favoriteStyles, previewText),
    [favoriteStyles, previewText]
  );

  const totalFavorites = styleFavoriteCount + fontFavoriteCount;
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

  function handleClearAll() {
    clearStyleFavorites();
    clearFontFavorites();
    setAnnouncement("Cleared all saved favorites.");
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
              Favorite Styles & Fonts
            </h1>
            <p className="mt-4 text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
              Your bookmarked real typefaces and Unicode text styles, stored
              locally in your browser with zero sign-in required.
            </p>
          </div>

          {totalFavorites > 0 ? (
            <Button variant="secondary" size="md" onClick={handleClearAll}>
              <Trash2 className="h-4 w-4" strokeWidth={1.5} />
              Clear All ({totalFavorites})
            </Button>
          ) : null}
        </div>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>

        {totalFavorites === 0 ? (
          <Card padding="lg" className="mt-10 max-w-2xl">
            <h2 className="font-serif text-2xl font-medium text-ink">
              No saved favorites yet
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-secondary">
              Click the heart icon on any typeface in the Real Font Explorer or
              any style in the Unicode Text Generator to collect your favorites
              here.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/fonts" variant="primary" size="md">
                Explore Real Fonts
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </ButtonLink>
              <ButtonLink href="/generator" variant="secondary" size="md">
                Open Unicode Generator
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
                Preview phrase across saved items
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

            <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-border pb-4">
              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  activeTab === "all"
                    ? "border-ink bg-ink text-canvas"
                    : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                All ({totalFavorites})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("fonts")}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  activeTab === "fonts"
                    ? "border-ink bg-ink text-canvas"
                    : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                Real Fonts ({fontFavoriteCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("unicode")}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  activeTab === "unicode"
                    ? "border-ink bg-ink text-canvas"
                    : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                Unicode Styles ({styleFavoriteCount})
              </button>
            </div>

            {(activeTab === "all" || activeTab === "fonts") &&
            favoriteFonts.length > 0 ? (
              <div className="mt-8">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-2xl font-medium text-ink">
                    Saved Typefaces ({favoriteFonts.length})
                  </h2>
                  <button
                    type="button"
                    onClick={clearFontFavorites}
                    className="text-xs text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Clear fonts
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-2">
                  {favoriteFonts.map((font) => (
                    <FontPreviewCard
                      key={font.id}
                      font={font}
                      previewText={previewText}
                      fontSize={28}
                      desiredWeight={font.defaultWeight}
                      letterSpacing={0}
                      lineHeight={1.25}
                      isFavorite
                      onToggleFavorite={toggleFontFavorite}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {(activeTab === "all" || activeTab === "unicode") &&
            transformedFavorites.length > 0 ? (
              <div className="mt-10">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-2xl font-medium text-ink">
                    Saved Unicode Styles ({transformedFavorites.length})
                  </h2>
                  <button
                    type="button"
                    onClick={clearStyleFavorites}
                    className="text-xs text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Clear styles
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
                  {transformedFavorites.map((item) => (
                    <StyleResultCard
                      key={item.style.id}
                      style={item.style}
                      output={item.output}
                      hasInput={hasInput}
                      isCopied={copiedId === item.style.id}
                      isFavorite
                      onCopy={handleCopy}
                      onToggleFavorite={toggleStyleFavorite}
                    />
                  ))}
                </div>
              </div>
            ) : null}
          </>
        )}
      </Container>
    </section>
  );
}
