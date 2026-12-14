"use client";

import { useMemo, useRef, useState } from "react";
import {
  Check,
  Copy,
  Heart,
  RotateCcw,
  Search,
  Shuffle,
  X,
} from "lucide-react";
import { StyleResultCard } from "@/components/generator/StyleResultCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { useFavoriteStyles } from "@/hooks/useFavoriteStyles";
import { countUnicodeCharacters } from "@/lib/unicode/grapheme";
import {
  filterStyles,
  getCategoryCounts,
  pickRandomStyle,
  transformStyles,
  UNICODE_CATEGORIES,
  UNICODE_STYLE_REGISTRY,
} from "@/lib/unicode/registry";
import type { CategoryFilter, UnicodeStyleDefinition } from "@/types/generator";

const DEFAULT_GENERATOR_TEXT = "Make every word feel different.";

const SAMPLE_PRESETS = [
  { label: "Editorial", text: "Make every word feel different." },
  { label: "Mixed + Emoji", text: "Fontora Studio ✨ Café 2026 🚀" },
  { label: "Alphanumeric", text: "ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789" },
];

export function UnicodeGeneratorWorkspace() {
  const [inputText, setInputText] = useState<string>(DEFAULT_GENERATOR_TEXT);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedAllState, setCopiedAllState] = useState<boolean>(false);
  const [randomStyleId, setRandomStyleId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string>("");

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { favoriteIds, favoriteCount, toggleFavorite } = useFavoriteStyles();

  const counts = useMemo(
    () => countUnicodeCharacters(inputText),
    [inputText]
  );

  const categoryCounts = useMemo(
    () => getCategoryCounts(UNICODE_STYLE_REGISTRY),
    []
  );

  const filteredStyles = useMemo(
    () =>
      filterStyles(
        UNICODE_STYLE_REGISTRY,
        searchQuery,
        selectedCategory,
        favoriteIds
      ),
    [searchQuery, selectedCategory, favoriteIds]
  );

  const transformedResults = useMemo(
    () => transformStyles(filteredStyles, inputText),
    [filteredStyles, inputText]
  );

  const randomPickItem = useMemo(() => {
    if (!randomStyleId) return null;
    const style = UNICODE_STYLE_REGISTRY.find((s) => s.id === randomStyleId);
    if (!style) return null;
    return {
      style,
      output: inputText.length > 0 ? style.transform(inputText) : "",
    };
  }, [randomStyleId, inputText]);

  const hasInput = inputText.length > 0;

  async function copyToClipboard(value: string, message: string) {
    try {
      await navigator.clipboard.writeText(value);
      setAnnouncement(message);
      return true;
    } catch {
      setAnnouncement("Clipboard permission unavailable in this browser.");
      return false;
    }
  }

  async function handleCopySingle(
    style: UnicodeStyleDefinition,
    value: string
  ) {
    if (!hasInput) return;
    const ok = await copyToClipboard(
      value,
      `Copied ${style.name} text to clipboard.`
    );
    if (ok) {
      setCopiedId(style.id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === style.id ? null : current));
      }, 1800);
    }
  }

  async function handleCopyAll() {
    if (!hasInput || transformedResults.length === 0) return;

    const payload = transformedResults
      .map((item) => `${item.style.name}:\n${item.output}`)
      .join("\n\n");

    const ok = await copyToClipboard(
      payload,
      `Copied all ${transformedResults.length} visible styles to clipboard.`
    );
    if (ok) {
      setCopiedAllState(true);
      window.setTimeout(() => {
        setCopiedAllState(false);
      }, 2000);
    }
  }

  function handleClearInput() {
    setInputText("");
    setAnnouncement("Input cleared.");
    textareaRef.current?.focus();
  }

  function handleRandomStyle() {
    const pool =
      filteredStyles.length > 0 ? filteredStyles : UNICODE_STYLE_REGISTRY;
    const picked = pickRandomStyle(pool, randomStyleId);
    if (!picked) return;
    setRandomStyleId(picked.id);
    setAnnouncement(`Selected random style: ${picked.name}.`);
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
            Unicode Engine · {UNICODE_STYLE_REGISTRY.length} Styles
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-ink sm:text-5xl leading-[1.08]">
            Unicode Text Generator
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
            Type or paste any phrase to convert it instantly across{" "}
            {UNICODE_STYLE_REGISTRY.length} Unicode typographic styles. Safe
            for emojis, accented text, and multi-line copy.
          </p>
        </div>

        <Card padding="md" className="mt-8 sm:mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor="generator-text-input"
              className="text-sm font-medium text-ink"
            >
              Source text
            </label>

            <div className="flex flex-wrap items-center gap-3">
              <span
                aria-live="polite"
                className="font-mono text-xs text-ink-muted tabular-nums"
              >
                {counts.graphemes}{" "}
                {counts.graphemes === 1 ? "character" : "characters"} ·{" "}
                {counts.codePoints} code points
              </span>

              {hasInput ? (
                <button
                  type="button"
                  onClick={handleClearInput}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-canvas px-2.5 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:border-border-strong hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Clear
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setInputText(DEFAULT_GENERATOR_TEXT)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-canvas px-2.5 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:border-border-strong hover:text-ink cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Load sample
                </button>
              )}
            </div>
          </div>

          <textarea
            ref={textareaRef}
            id="generator-text-input"
            value={inputText}
            onChange={(event) => setInputText(event.target.value)}
            rows={4}
            placeholder="Type your words, numbers, punctuation, or emojis here..."
            aria-describedby="generator-input-hint"
            className="mt-3 w-full resize-y rounded-lg border border-border-strong bg-canvas px-4 py-3.5 text-base leading-7 text-ink placeholder:text-ink-muted transition-colors duration-150 focus:border-ink focus:outline-none sm:text-lg"
          />

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs text-ink-muted">Presets:</span>
              {SAMPLE_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setInputText(preset.text)}
                  className={`rounded-md border px-2.5 py-1 text-xs transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    inputText === preset.text
                      ? "border-ink bg-ink text-canvas"
                      : "border-border bg-surface-subtle/70 text-ink-secondary hover:border-border-strong hover:text-ink"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <p id="generator-input-hint" className="text-xs text-ink-muted">
              Unsupported characters, accents, and emojis pass through safely.
            </p>
          </div>
        </Card>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="style-search-input" className="sr-only">
              Search Unicode styles
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <input
              id="style-search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search styles, categories, or tags..."
              className="h-10 w-full rounded-lg border border-border-strong bg-surface pl-10 pr-9 text-sm text-ink placeholder:text-ink-muted transition-colors duration-150 focus:border-ink focus:outline-none"
            />
            {searchQuery.length > 0 ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear style search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              size="md"
              onClick={handleRandomStyle}
            >
              <Shuffle className="h-4 w-4" strokeWidth={1.5} />
              Random Style
            </Button>

            <Button
              variant="primary"
              size="md"
              disabled={!hasInput || transformedResults.length === 0}
              onClick={handleCopyAll}
            >
              {copiedAllState ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={1.75} />
                  Copied {transformedResults.length} Styles
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.5} />
                  Copy All ({transformedResults.length})
                </>
              )}
            </Button>
          </div>
        </div>

        <div
          role="region"
          aria-label="Category filters"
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
              {UNICODE_STYLE_REGISTRY.length}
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

          {UNICODE_CATEGORIES.map((category) => {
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

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>

        {randomPickItem ? (
          <div className="mt-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant="accent">Random Pick</Badge>
                <span className="text-xs text-ink-muted">
                  Spotlighted from{" "}
                  {filteredStyles.length > 0 ? "current filter" : "full registry"}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setRandomStyleId(null)}
                className="text-xs text-ink-muted hover:text-ink cursor-pointer"
              >
                Dismiss
              </button>
            </div>
            <StyleResultCard
              style={randomPickItem.style}
              output={randomPickItem.output}
              hasInput={hasInput}
              isCopied={copiedId === randomPickItem.style.id}
              isFavorite={favoriteIds.has(randomPickItem.style.id)}
              isHighlighted
              onCopy={handleCopySingle}
              onToggleFavorite={toggleFavorite}
            />
          </div>
        ) : null}

        {!hasInput ? (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-surface-subtle/60 px-5 py-3.5">
            <p className="text-sm text-ink-secondary">
              Source input is empty. Showing style specimens below — enter text
              above to enable copying.
            </p>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setInputText(DEFAULT_GENERATOR_TEXT)}
            >
              Insert sample text
            </Button>
          </div>
        ) : null}

        <div className="mt-6 flex items-center justify-between gap-2 text-xs text-ink-muted">
          <p className="font-mono tabular-nums">
            Showing {transformedResults.length} of{" "}
            {UNICODE_STYLE_REGISTRY.length} styles
          </p>
          {searchQuery || selectedCategory !== "All" ? (
            <button
              type="button"
              onClick={handleResetFilters}
              className="font-medium text-accent hover:text-accent-hover cursor-pointer"
            >
              Reset filters
            </button>
          ) : null}
        </div>

        {transformedResults.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 sm:gap-5">
            {transformedResults.map((item) => (
              <StyleResultCard
                key={item.style.id}
                style={item.style}
                output={item.output}
                hasInput={hasInput}
                isCopied={copiedId === item.style.id}
                isFavorite={favoriteIds.has(item.style.id)}
                isHighlighted={randomStyleId === item.style.id}
                onCopy={handleCopySingle}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <Card padding="lg" className="mt-4 text-center">
            <h2 className="font-serif text-2xl font-medium text-ink">
              {selectedCategory === "Favorites" && favoriteCount === 0
                ? "No saved favorite styles yet"
                : "No styles match your filter"}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-secondary">
              {selectedCategory === "Favorites" && favoriteCount === 0
                ? "Click the heart button on any style card to save it locally in your browser."
                : "Try another search keyword or clear your active category filter."}
            </p>
            <div className="mt-5 flex justify-center">
              <Button
                variant="secondary"
                size="md"
                onClick={handleResetFilters}
              >
                Show all {UNICODE_STYLE_REGISTRY.length} styles
              </Button>
            </div>
          </Card>
        )}
      </Container>
    </section>
  );
}
