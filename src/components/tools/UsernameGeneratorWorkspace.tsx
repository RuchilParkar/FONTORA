"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Heart, RefreshCw, Shuffle, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { useFavoriteUsernames } from "@/hooks/useToolStorage";
import {
  GAMING_CATEGORIES,
  generateGamingUsernames,
  pickRandomSampleBaseName,
  SAMPLE_BASE_NAMES,
} from "@/lib/tools/username-generator";
import type { GamingCategory, GamingCategoryFilter } from "@/types/tools";

export function UsernameGeneratorWorkspace() {
  const [baseName, setBaseName] = useState<string>("Vortex");
  const [selectedCategory, setSelectedCategory] =
    useState<GamingCategoryFilter>("All");
  const [includePrefixes, setIncludePrefixes] = useState<boolean>(true);
  const [includeSuffixes, setIncludeSuffixes] = useState<boolean>(true);
  const [includeSeparators, setIncludeSeparators] = useState<boolean>(true);
  const [includeSymbols, setIncludeSymbols] = useState<boolean>(true);
  const [useUnicodeTransforms, setUseUnicodeTransforms] =
    useState<boolean>(true);
  const [seed, setSeed] = useState<number>(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState<string>("");

  const {
    favorites,
    favoriteValueSet,
    favoriteCount,
    toggleFavoriteUsername,
    clearFavoriteUsernames,
  } = useFavoriteUsernames();

  const generatedNames = useMemo(() => {
    if (selectedCategory === "Favorites") {
      return [];
    }
    return generateGamingUsernames({
      baseName,
      category: selectedCategory,
      includePrefixes,
      includeSuffixes,
      includeSeparators,
      includeSymbols,
      useUnicodeTransforms,
      seed,
    });
  }, [
    baseName,
    selectedCategory,
    includePrefixes,
    includeSuffixes,
    includeSeparators,
    includeSymbols,
    useUnicodeTransforms,
    seed,
  ]);

  async function handleCopy(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setAnnouncement(`Copied ${value} to clipboard.`);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      setAnnouncement("Clipboard permission unavailable in this browser.");
    }
  }

  function handleRegenerate() {
    setSeed((prev) => prev + 1);
    setAnnouncement("Regenerated username variations.");
  }

  function handleRandomize() {
    const nextName = pickRandomSampleBaseName(baseName.trim());
    const randomCatIndex = Math.floor(
      Math.random() * (GAMING_CATEGORIES.length + 1)
    );
    const nextCategory: GamingCategoryFilter =
      randomCatIndex === GAMING_CATEGORIES.length
        ? "All"
        : GAMING_CATEGORIES[randomCatIndex];

    setBaseName(nextName);
    setSelectedCategory(nextCategory);
    setSeed((prev) => prev + Math.floor(Math.random() * 17) + 1);
    setAnnouncement(`Generated random variations for ${nextName}.`);
  }

  const displayedFavorites = useMemo(
    () =>
      favorites.map((fav) => ({
        id: fav.id,
        value: fav.value,
        category: fav.category as GamingCategory,
        patternLabel: "Saved favorite",
        styleName: "LocalStorage",
      })),
    [favorites]
  );

  const visibleList =
    selectedCategory === "Favorites" ? displayedFavorites : generatedNames;

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-medium text-accent">
            Typography Utility · Identity & Handles
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-ink sm:text-5xl leading-[1.08]">
            Gaming Name Generator
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
            Enter a base handle to generate stylized gamer tags powered by
            FONTORA&apos;s Unicode engine, curated prefixes, separators, and
            decorative framing.
          </p>
        </div>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>

        <Card padding="md" className="mt-8 sm:mt-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="base-name-input"
                  className="text-sm font-medium text-ink"
                >
                  Base name
                </label>
                {baseName.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setBaseName("")}
                    className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                    Clear
                  </button>
                ) : null}
              </div>

              <input
                id="base-name-input"
                type="text"
                value={baseName}
                onChange={(event) => setBaseName(event.target.value)}
                maxLength={28}
                placeholder="Enter a base name (e.g. Vortex, Kael, Nova)..."
                className="mt-2 h-11 w-full rounded-lg border border-border-strong bg-canvas px-4 text-base text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="secondary"
                size="lg"
                onClick={handleRandomize}
              >
                <Shuffle className="h-4 w-4" strokeWidth={1.5} />
                Randomize
              </Button>
              <Button
                variant="primary"
                size="lg"
                disabled={baseName.trim().length === 0}
                onClick={handleRegenerate}
              >
                <RefreshCw className="h-4 w-4" strokeWidth={1.5} />
                Regenerate
              </Button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs text-ink-muted">Examples:</span>
            {SAMPLE_BASE_NAMES.slice(0, 5).map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setBaseName(sample)}
                className={`rounded-md border px-2.5 py-1 text-xs transition-colors duration-150 cursor-pointer ${
                  baseName === sample
                    ? "border-ink bg-ink text-canvas"
                    : "border-border bg-surface-subtle/70 text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                {sample}
              </button>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
            <span className="mr-1 text-xs font-medium text-ink-secondary">
              Modifiers:
            </span>
            {[
              {
                label: "Unicode styles",
                checked: useUnicodeTransforms,
                toggle: () => setUseUnicodeTransforms((prev) => !prev),
              },
              {
                label: "Prefixes",
                checked: includePrefixes,
                toggle: () => setIncludePrefixes((prev) => !prev),
              },
              {
                label: "Suffixes",
                checked: includeSuffixes,
                toggle: () => setIncludeSuffixes((prev) => !prev),
              },
              {
                label: "Separators",
                checked: includeSeparators,
                toggle: () => setIncludeSeparators((prev) => !prev),
              },
              {
                label: "Symbols",
                checked: includeSymbols,
                toggle: () => setIncludeSymbols((prev) => !prev),
              },
            ].map((mod) => (
              <button
                key={mod.label}
                type="button"
                aria-pressed={mod.checked}
                onClick={mod.toggle}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  mod.checked
                    ? "border-accent/40 bg-accent-subtle text-accent"
                    : "border-border bg-canvas text-ink-muted hover:border-border-strong hover:text-ink"
                }`}
              >
                {mod.label}
              </button>
            ))}
          </div>
        </Card>

        <div
          role="region"
          aria-label="Name style categories"
          className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={selectedCategory === "All"}
              onClick={() => setSelectedCategory("All")}
              className={`inline-flex h-8 items-center rounded-lg border px-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                selectedCategory === "All"
                  ? "border-ink bg-ink text-canvas"
                  : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
              }`}
            >
              All Categories
            </button>

            <button
              type="button"
              aria-pressed={selectedCategory === "Favorites"}
              onClick={() => setSelectedCategory("Favorites")}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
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

            {GAMING_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex h-8 items-center rounded-lg border px-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  selectedCategory === category
                    ? "border-ink bg-ink text-canvas"
                    : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {selectedCategory === "Favorites" && favoriteCount > 0 ? (
            <button
              type="button"
              onClick={clearFavoriteUsernames}
              className="text-xs text-ink-muted hover:text-ink cursor-pointer"
            >
              Clear saved names
            </button>
          ) : null}
        </div>

        {visibleList.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visibleList.map((item) => {
              const isFavorite = favoriteValueSet.has(item.value);
              const isCopied = copiedId === item.id;

              return (
                <Card
                  key={item.id}
                  padding="md"
                  className="flex flex-col justify-between gap-4 hover:border-border-strong transition-colors duration-150"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <Badge>{item.category}</Badge>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {item.styleName}
                      </span>
                    </div>

                    <p className="mt-4 break-words rounded-lg border border-border bg-canvas px-3.5 py-3 text-lg text-ink">
                      {item.value}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-border pt-3">
                    <span className="text-xs text-ink-muted">
                      {item.patternLabel}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          toggleFavoriteUsername({
                            id: item.value,
                            value: item.value,
                            category: item.category,
                          })
                        }
                        aria-pressed={isFavorite}
                        aria-label={
                          isFavorite
                            ? `Remove ${item.value} from favorites`
                            : `Save ${item.value} to favorites`
                        }
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors duration-150 cursor-pointer ${
                          isFavorite
                            ? "border-accent/40 bg-accent-subtle text-accent"
                            : "border-border bg-canvas text-ink-muted hover:border-border-strong hover:text-ink"
                        }`}
                      >
                        <Heart
                          className="h-3.5 w-3.5"
                          strokeWidth={1.75}
                          fill={isFavorite ? "currentColor" : "none"}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, item.value)}
                        aria-label={`Copy ${item.value}`}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-canvas px-2.5 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:border-border-strong hover:text-ink cursor-pointer"
                      >
                        {isCopied ? (
                          <>
                            <Check
                              className="h-3.5 w-3.5 text-accent"
                              strokeWidth={1.75}
                            />
                            <span className="text-accent">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card padding="lg" className="mt-6 text-center">
            <h2 className="font-serif text-2xl font-medium text-ink">
              {selectedCategory === "Favorites"
                ? "No saved gaming names yet"
                : "Enter a base name to generate"}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-secondary">
              {selectedCategory === "Favorites"
                ? "Click the heart button on any generated name to bookmark it in your browser."
                : "Type a word above or click Randomize to create stylized variations."}
            </p>
            <div className="mt-5 flex justify-center gap-3">
              {selectedCategory === "Favorites" ? (
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => setSelectedCategory("All")}
                >
                  Browse generated names
                </Button>
              ) : (
                <Button variant="primary" size="md" onClick={handleRandomize}>
                  <Shuffle className="h-4 w-4" strokeWidth={1.5} />
                  Generate Random Name
                </Button>
              )}
            </div>
          </Card>
        )}
      </Container>
    </section>
  );
}
