"use client";

import { useMemo, useState } from "react";
import { Heart, RotateCcw, Search, X } from "lucide-react";
import { FontPreviewCard } from "@/components/fonts/FontPreviewCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { useFavoriteFonts } from "@/hooks/useFavoriteFonts";
import {
  filterFonts,
  FONT_CATEGORIES,
  FONT_REGISTRY,
  getFontCategoryCounts,
  getWeightLabel,
} from "@/lib/fonts/registry";
import type { FontCategoryFilter } from "@/types/fonts";

const DEFAULT_PREVIEW_TEXT = "Make every word feel different.";
const DEFAULT_FONT_SIZE = 30;
const DEFAULT_WEIGHT = 400;
const DEFAULT_LETTER_SPACING = 0;
const DEFAULT_LINE_HEIGHT = 1.25;

const SAMPLE_PHRASES = [
  "Make every word feel different.",
  "Pack my box with five dozen liquor jugs.",
  "Editorial craft · 0123456789",
];

export function FontExplorerWorkspace() {
  const [previewText, setPreviewText] = useState<string>(DEFAULT_PREVIEW_TEXT);
  const [fontSize, setFontSize] = useState<number>(DEFAULT_FONT_SIZE);
  const [fontWeight, setFontWeight] = useState<number>(DEFAULT_WEIGHT);
  const [letterSpacing, setLetterSpacing] = useState<number>(
    DEFAULT_LETTER_SPACING
  );
  const [lineHeight, setLineHeight] = useState<number>(DEFAULT_LINE_HEIGHT);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] =
    useState<FontCategoryFilter>("All");

  const { favoriteIds, favoriteCount, toggleFavorite } = useFavoriteFonts();

  const categoryCounts = useMemo(
    () => getFontCategoryCounts(FONT_REGISTRY),
    []
  );

  const filteredFonts = useMemo(
    () =>
      filterFonts(FONT_REGISTRY, searchQuery, selectedCategory, favoriteIds),
    [searchQuery, selectedCategory, favoriteIds]
  );

  const controlsModified =
    previewText !== DEFAULT_PREVIEW_TEXT ||
    fontSize !== DEFAULT_FONT_SIZE ||
    fontWeight !== DEFAULT_WEIGHT ||
    letterSpacing !== DEFAULT_LETTER_SPACING ||
    lineHeight !== DEFAULT_LINE_HEIGHT;

  function handleResetControls() {
    setPreviewText(DEFAULT_PREVIEW_TEXT);
    setFontSize(DEFAULT_FONT_SIZE);
    setFontWeight(DEFAULT_WEIGHT);
    setLetterSpacing(DEFAULT_LETTER_SPACING);
    setLineHeight(DEFAULT_LINE_HEIGHT);
  }

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedCategory("All");
  }

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium text-accent">
            Open-Source Type Library · {FONT_REGISTRY.length} Families
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-ink sm:text-5xl leading-[1.08]">
            Real Font Explorer
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
            Inspect {FONT_REGISTRY.length} curated open-source typefaces across
            five classifications. Fonts load lazily on scroll with{" "}
            <code className="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[0.9em]">
              font-display: swap
            </code>{" "}
            and SIL Open Font License attribution.
          </p>
        </div>

        <Card padding="md" className="mt-8 sm:mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="explorer-preview-input"
              className="text-sm font-medium text-ink"
            >
              Custom preview text
            </label>

            <div className="flex flex-wrap items-center gap-2">
              {SAMPLE_PHRASES.map((phrase, idx) => (
                <button
                  key={phrase}
                  type="button"
                  onClick={() => setPreviewText(phrase)}
                  className={`rounded-md border px-2.5 py-1 text-xs transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    previewText === phrase
                      ? "border-ink bg-ink text-canvas"
                      : "border-border bg-surface-subtle/70 text-ink-secondary hover:border-border-strong hover:text-ink"
                  }`}
                >
                  Sample {idx + 1}
                </button>
              ))}

              {controlsModified ? (
                <button
                  type="button"
                  onClick={handleResetControls}
                  className="inline-flex items-center gap-1 rounded-md border border-border bg-canvas px-2.5 py-1 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:border-border-strong hover:text-ink cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
                  Reset
                </button>
              ) : null}
            </div>
          </div>

          <input
            id="explorer-preview-input"
            type="text"
            value={previewText}
            onChange={(event) => setPreviewText(event.target.value)}
            placeholder="Type any sentence to preview across all font cards..."
            maxLength={140}
            className="mt-3 h-11 w-full rounded-lg border border-border-strong bg-canvas px-4 text-base text-ink placeholder:text-ink-muted transition-colors duration-150 focus:border-ink focus:outline-none"
          />

          <div className="mt-5 grid grid-cols-1 gap-5 border-t border-border pt-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="explorer-size-range"
                  className="font-medium text-ink-secondary"
                >
                  Font size
                </label>
                <span className="font-mono text-ink tabular-nums">
                  {fontSize}px
                </span>
              </div>
              <input
                id="explorer-size-range"
                type="range"
                min={18}
                max={54}
                step={1}
                value={fontSize}
                onChange={(event) => setFontSize(Number(event.target.value))}
                className="mt-2 w-full accent-accent cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="explorer-weight-range"
                  className="font-medium text-ink-secondary"
                >
                  Font weight
                </label>
                <span className="font-mono text-ink tabular-nums">
                  {fontWeight} · {getWeightLabel(fontWeight)}
                </span>
              </div>
              <input
                id="explorer-weight-range"
                type="range"
                min={100}
                max={900}
                step={100}
                value={fontWeight}
                onChange={(event) => setFontWeight(Number(event.target.value))}
                className="mt-2 w-full accent-accent cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="explorer-tracking-range"
                  className="font-medium text-ink-secondary"
                >
                  Letter spacing
                </label>
                <span className="font-mono text-ink tabular-nums">
                  {letterSpacing >= 0
                    ? `+${letterSpacing.toFixed(2)}`
                    : letterSpacing.toFixed(2)}
                  em
                </span>
              </div>
              <input
                id="explorer-tracking-range"
                type="range"
                min={-0.05}
                max={0.15}
                step={0.01}
                value={letterSpacing}
                onChange={(event) =>
                  setLetterSpacing(Number(event.target.value))
                }
                className="mt-2 w-full accent-accent cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label
                  htmlFor="explorer-leading-range"
                  className="font-medium text-ink-secondary"
                >
                  Line height
                </label>
                <span className="font-mono text-ink tabular-nums">
                  {lineHeight.toFixed(2)}
                </span>
              </div>
              <input
                id="explorer-leading-range"
                type="range"
                min={1}
                max={2}
                step={0.05}
                value={lineHeight}
                onChange={(event) => setLineHeight(Number(event.target.value))}
                className="mt-2 w-full accent-accent cursor-pointer"
              />
            </div>
          </div>
        </Card>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="font-search-input" className="sr-only">
              Search font families
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <input
              id="font-search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search fonts, designers, or notes..."
              className="h-10 w-full rounded-lg border border-border-strong bg-surface pl-10 pr-9 text-sm text-ink placeholder:text-ink-muted transition-colors duration-150 focus:border-ink focus:outline-none"
            />
            {searchQuery.length > 0 ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear font search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            ) : null}
          </div>

          <p className="font-mono text-xs text-ink-muted tabular-nums">
            Showing {filteredFonts.length} of {FONT_REGISTRY.length} families
          </p>
        </div>

        <div
          role="region"
          aria-label="Font category filters"
          className="mt-5 flex flex-wrap items-center gap-2 border-b border-border pb-6"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              selectedCategory === "All"
                ? "border-ink bg-ink text-canvas"
                : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
            }`}
          >
            <span>All</span>
            <span className="font-mono text-[11px] opacity-75 tabular-nums">
              {FONT_REGISTRY.length}
            </span>
          </button>

          <button
            type="button"
            aria-pressed={selectedCategory === "Favorites"}
            onClick={() => setSelectedCategory("Favorites")}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              selectedCategory === "Favorites"
                ? "border-accent bg-accent text-white"
                : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
            }`}
          >
            <Heart
              className="h-3 w-3"
              strokeWidth={1.75}
              fill={selectedCategory === "Favorites" ? "currentColor" : "none"}
            />
            <span>Favorites</span>
            <span className="font-mono text-[11px] opacity-75 tabular-nums">
              {favoriteCount}
            </span>
          </button>

          {FONT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  active
                    ? "border-ink bg-ink text-canvas"
                    : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                <span>{category}</span>
                <span className="font-mono text-[11px] opacity-75 tabular-nums">
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {filteredFonts.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {filteredFonts.map((font) => (
              <FontPreviewCard
                key={font.id}
                font={font}
                previewText={previewText}
                fontSize={fontSize}
                desiredWeight={fontWeight}
                letterSpacing={letterSpacing}
                lineHeight={lineHeight}
                isFavorite={favoriteIds.has(font.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <Card padding="lg" className="mt-6 text-center">
            <h2 className="font-serif text-2xl font-medium text-ink">
              {selectedCategory === "Favorites" && favoriteCount === 0
                ? "No saved favorite fonts yet"
                : "No fonts match your filter"}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-secondary">
              {selectedCategory === "Favorites" && favoriteCount === 0
                ? "Click the heart button on any font card to bookmark it locally in your browser."
                : "Try searching by another font family, designer, or reset the active category."}
            </p>
            <div className="mt-5 flex justify-center">
              <Button variant="secondary" size="md" onClick={handleResetFilters}>
                Show all {FONT_REGISTRY.length} fonts
              </Button>
            </div>
          </Card>
        )}
      </Container>
    </section>
  );
}
