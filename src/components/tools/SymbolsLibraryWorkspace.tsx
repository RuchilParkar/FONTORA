"use client";

import { useMemo, useState } from "react";
import { Check, Clock, Copy, Heart, Plus, Search, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { useSymbolStorage } from "@/hooks/useToolStorage";
import {
  filterSymbols,
  getSymbolCategoryCounts,
  SYMBOL_CATEGORIES,
  SYMBOL_LIBRARY,
} from "@/lib/tools/symbols";
import type { SymbolCategoryFilter, SymbolItem } from "@/types/tools";

export function SymbolsLibraryWorkspace() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] =
    useState<SymbolCategoryFilter>("All");
  const [combinationText, setCombinationText] = useState<string>("✦ — ♥ — ✦");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedCombo, setCopiedCombo] = useState<boolean>(false);
  const [announcement, setAnnouncement] = useState<string>("");

  const {
    favoriteIds,
    favoriteCount,
    recentIdsList,
    toggleFavoriteSymbol,
    clearFavoriteSymbols,
    recordRecentSymbol,
    clearRecentSymbols,
  } = useSymbolStorage();

  const categoryCounts = useMemo(
    () => getSymbolCategoryCounts(SYMBOL_LIBRARY),
    []
  );

  const filteredSymbols = useMemo(
    () =>
      filterSymbols(
        SYMBOL_LIBRARY,
        searchQuery,
        selectedCategory,
        favoriteIds,
        recentIdsList
      ),
    [searchQuery, selectedCategory, favoriteIds, recentIdsList]
  );

  const recentItems = useMemo(() => {
    const map = new Map(SYMBOL_LIBRARY.map((item) => [item.id, item]));
    return recentIdsList
      .map((id) => map.get(id))
      .filter((item): item is SymbolItem => item !== undefined);
  }, [recentIdsList]);

  async function handleCopySymbol(item: SymbolItem) {
    try {
      await navigator.clipboard.writeText(item.symbol);
      recordRecentSymbol(item.id);
      setCopiedId(item.id);
      setAnnouncement(`Copied ${item.name} (${item.symbol}) to clipboard.`);
      window.setTimeout(() => {
        setCopiedId((current) => (current === item.id ? null : current));
      }, 1600);
    } catch {
      setAnnouncement("Clipboard permission unavailable in this browser.");
    }
  }

  function handleAddToCombination(item: SymbolItem) {
    recordRecentSymbol(item.id);
    setCombinationText((prev) =>
      prev.length > 0 ? `${prev} ${item.symbol}` : item.symbol
    );
    setAnnouncement(`Added ${item.name} to combination builder.`);
  }

  async function handleCopyCombination() {
    if (combinationText.length === 0) return;
    try {
      await navigator.clipboard.writeText(combinationText);
      setCopiedCombo(true);
      setAnnouncement("Copied symbol combination to clipboard.");
      window.setTimeout(() => setCopiedCombo(false), 1800);
    } catch {
      setAnnouncement("Clipboard permission unavailable in this browser.");
    }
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
            Glyph & Kaomoji Index · {SYMBOL_LIBRARY.length} Items
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-ink sm:text-5xl leading-[1.08]">
            Symbols & Kaomoji Library
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
            Browse, search, and combine Unicode symbols, typographic
            separators, mathematical marks, and expressive kaomoji with instant
            copy and local history.
          </p>
        </div>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>

        {/* Combination Builder */}
        <Card padding="md" className="mt-8 sm:mt-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="symbol-combination-input"
              className="text-sm font-medium text-ink"
            >
              Combination builder
            </label>
            <span className="text-xs text-ink-muted">
              Click + on any symbol card below to append it here
            </span>
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <input
              id="symbol-combination-input"
              type="text"
              value={combinationText}
              onChange={(event) => setCombinationText(event.target.value)}
              placeholder="Assemble a custom divider or symbol sequence..."
              className="h-11 flex-1 rounded-lg border border-border-strong bg-canvas px-4 text-base text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
            <div className="flex items-center gap-2">
              <Button
                variant="primary"
                size="lg"
                disabled={combinationText.length === 0}
                onClick={handleCopyCombination}
              >
                {copiedCombo ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={1.75} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" strokeWidth={1.5} />
                    Copy Combination
                  </>
                )}
              </Button>
              <Button
                variant="secondary"
                size="lg"
                disabled={combinationText.length === 0}
                onClick={() => setCombinationText("")}
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
                Clear
              </Button>
            </div>
          </div>
        </Card>

        {/* Recently Used Strip */}
        {recentItems.length > 0 ? (
          <div className="mt-6 rounded-xl border border-border bg-surface px-4 py-3.5 sm:px-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-medium text-ink-secondary">
                <Clock className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
                <span>Recently used</span>
              </div>
              <button
                type="button"
                onClick={clearRecentSymbols}
                className="text-xs text-ink-muted hover:text-ink cursor-pointer"
              >
                Clear recent
              </button>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {recentItems.slice(0, 12).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleCopySymbol(item)}
                  title={`Copy ${item.name}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-canvas px-2.5 py-1.5 text-xs text-ink transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle cursor-pointer"
                >
                  <span>{item.symbol}</span>
                  {copiedId === item.id ? (
                    <Check
                      className="h-3 w-3 text-accent"
                      strokeWidth={1.75}
                    />
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {/* Search & Filters */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="symbol-search-input" className="sr-only">
              Search symbols and kaomoji
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <input
              id="symbol-search-input"
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by name, symbol, or keyword..."
              className="h-10 w-full rounded-lg border border-border-strong bg-surface pl-10 pr-9 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none"
            />
            {searchQuery.length > 0 ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear symbol search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-4 text-xs text-ink-muted">
            <span className="font-mono tabular-nums">
              Showing {filteredSymbols.length} of {SYMBOL_LIBRARY.length}
            </span>
            {selectedCategory === "Favorites" && favoriteCount > 0 ? (
              <button
                type="button"
                onClick={clearFavoriteSymbols}
                className="hover:text-ink cursor-pointer"
              >
                Clear favorites
              </button>
            ) : null}
          </div>
        </div>

        <div
          role="region"
          aria-label="Symbol category filters"
          className="mt-5 flex flex-wrap items-center gap-2 border-b border-border pb-6"
        >
          <button
            type="button"
            aria-pressed={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
              selectedCategory === "All"
                ? "border-ink bg-ink text-canvas"
                : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
            }`}
          >
            <span>All</span>
            <span className="font-mono text-[11px] opacity-75 tabular-nums">
              {SYMBOL_LIBRARY.length}
            </span>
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

          <button
            type="button"
            aria-pressed={selectedCategory === "Recent"}
            onClick={() => setSelectedCategory("Recent")}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
              selectedCategory === "Recent"
                ? "border-ink bg-ink text-canvas"
                : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
            }`}
          >
            <Clock className="h-3 w-3" strokeWidth={1.5} />
            <span>Recent</span>
            <span className="font-mono text-[11px] opacity-75 tabular-nums">
              {recentItems.length}
            </span>
          </button>

          {SYMBOL_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                selectedCategory === category
                  ? "border-ink bg-ink text-canvas"
                  : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
              }`}
            >
              <span>{category}</span>
              <span className="font-mono text-[11px] opacity-75 tabular-nums">
                {categoryCounts[category]}
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredSymbols.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSymbols.map((item) => {
              const isFavorite = favoriteIds.has(item.id);
              const isCopied = copiedId === item.id;

              return (
                <Card
                  key={item.id}
                  padding="sm"
                  className="flex flex-col justify-between gap-4 hover:border-border-strong transition-colors duration-150"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-ink">
                        {item.name}
                      </p>
                      <Badge className="mt-1.5">{item.category}</Badge>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleAddToCombination(item)}
                        aria-label={`Add ${item.name} to combination builder`}
                        title="Add to combination builder"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-canvas text-ink-muted transition-colors duration-150 hover:border-border-strong hover:text-ink cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleFavoriteSymbol(item.id)}
                        aria-pressed={isFavorite}
                        aria-label={
                          isFavorite
                            ? `Remove ${item.name} from favorites`
                            : `Save ${item.name} to favorites`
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
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-canvas px-4 py-3">
                    <span className="truncate text-2xl text-ink">
                      {item.symbol}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleCopySymbol(item)}
                      aria-label={`Copy ${item.name}`}
                      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:border-border-strong hover:text-ink cursor-pointer"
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
                </Card>
              );
            })}
          </div>
        ) : (
          <Card padding="lg" className="mt-6 text-center">
            <h2 className="font-serif text-2xl font-medium text-ink">
              {selectedCategory === "Favorites" && favoriteCount === 0
                ? "No saved favorite symbols yet"
                : selectedCategory === "Recent" && recentItems.length === 0
                ? "No recently used symbols yet"
                : "No symbols match your filter"}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-ink-secondary">
              {selectedCategory === "Favorites" && favoriteCount === 0
                ? "Click the heart button on any symbol card to bookmark it locally."
                : selectedCategory === "Recent" && recentItems.length === 0
                ? "Copy or add any symbol to see your recent history here."
                : "Try another keyword or reset the active category filter."}
            </p>
            <div className="mt-5 flex justify-center">
              <Button variant="secondary" size="md" onClick={handleResetFilters}>
                Show all {SYMBOL_LIBRARY.length} symbols
              </Button>
            </div>
          </Card>
        )}
      </Container>
    </section>
  );
}
