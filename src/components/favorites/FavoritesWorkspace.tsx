"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, Copy, Heart, Trash2 } from "lucide-react";
import { FontPreviewCard } from "@/components/fonts/FontPreviewCard";
import { StyleResultCard } from "@/components/generator/StyleResultCard";
import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { useFavoriteFonts } from "@/hooks/useFavoriteFonts";
import { useFavoriteStyles } from "@/hooks/useFavoriteStyles";
import {
  useFavoritePairings,
  useFavoriteUsernames,
  useSymbolStorage,
} from "@/hooks/useToolStorage";
import { FONT_REGISTRY, getFontBySlug } from "@/lib/fonts/registry";
import { SYMBOL_LIBRARY } from "@/lib/tools/symbols";
import {
  transformStyles,
  UNICODE_STYLE_REGISTRY,
} from "@/lib/unicode/registry";
import type { UnicodeStyleDefinition } from "@/types/generator";

const DEFAULT_FAVORITES_PREVIEW = "Your words. Your typography. Your style.";

type FavoritesTab =
  | "all"
  | "fonts"
  | "unicode"
  | "usernames"
  | "symbols"
  | "pairings";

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

  const {
    favorites: favoriteUsernames,
    favoriteCount: usernameFavoriteCount,
    toggleFavoriteUsername,
    clearFavoriteUsernames,
  } = useFavoriteUsernames();

  const {
    favoriteIds: favoriteSymbolIds,
    favoriteCount: symbolFavoriteCount,
    toggleFavoriteSymbol,
    clearFavoriteSymbols,
  } = useSymbolStorage();

  const {
    pairings: favoritePairings,
    pairingCount: pairingFavoriteCount,
    removePairing,
    clearPairings,
  } = useFavoritePairings();

  const favoriteStyles = useMemo(
    () =>
      UNICODE_STYLE_REGISTRY.filter((style) => favoriteStyleIds.has(style.id)),
    [favoriteStyleIds]
  );

  const favoriteFonts = useMemo(
    () => FONT_REGISTRY.filter((font) => favoriteFontIds.has(font.id)),
    [favoriteFontIds]
  );

  const favoriteSymbols = useMemo(
    () => SYMBOL_LIBRARY.filter((item) => favoriteSymbolIds.has(item.id)),
    [favoriteSymbolIds]
  );

  const transformedFavorites = useMemo(
    () => transformStyles(favoriteStyles, previewText),
    [favoriteStyles, previewText]
  );

  const totalFavorites =
    styleFavoriteCount +
    fontFavoriteCount +
    usernameFavoriteCount +
    symbolFavoriteCount +
    pairingFavoriteCount;

  const hasInput = previewText.length > 0;

  async function handleCopyText(id: string, value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setAnnouncement(`Copied ${label} to clipboard.`);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      setAnnouncement("Clipboard permission unavailable in this browser.");
    }
  }

  async function handleCopyStyle(style: UnicodeStyleDefinition, value: string) {
    if (!hasInput) return;
    await handleCopyText(style.id, value, style.name);
  }

  function handleClearAll() {
    clearStyleFavorites();
    clearFontFavorites();
    clearFavoriteUsernames();
    clearFavoriteSymbols();
    clearPairings();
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
              Favorite Styles & Tools
            </h1>
            <p className="mt-4 text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
              Your bookmarked typefaces, Unicode styles, gaming names, symbols,
              and font pairings stored locally in your browser.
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
              Bookmark items using the heart icon across Real Font Explorer,
              Unicode Generator, Gaming Name Generator, Symbols Library, or Font
              Pairing Tool.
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
            {fontFavoriteCount > 0 || styleFavoriteCount > 0 ? (
              <Card padding="md" className="mt-8">
                <label
                  htmlFor="favorites-preview-input"
                  className="text-sm font-medium text-ink"
                >
                  Preview phrase across saved fonts & Unicode styles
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
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-2 border-b border-border pb-4">
              {(
                [
                  { id: "all", label: `All (${totalFavorites})` },
                  { id: "fonts", label: `Fonts (${fontFavoriteCount})` },
                  { id: "unicode", label: `Unicode (${styleFavoriteCount})` },
                  {
                    id: "usernames",
                    label: `Gaming Names (${usernameFavoriteCount})`,
                  },
                  { id: "symbols", label: `Symbols (${symbolFavoriteCount})` },
                  {
                    id: "pairings",
                    label: `Pairings (${pairingFavoriteCount})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    activeTab === tab.id
                      ? "border-ink bg-ink text-canvas"
                      : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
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
                      onCopy={handleCopyStyle}
                      onToggleFavorite={toggleStyleFavorite}
                    />
                  ))}
                </div>
              </div>
            ) : null}

            {(activeTab === "all" || activeTab === "usernames") &&
            favoriteUsernames.length > 0 ? (
              <div className="mt-10">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-2xl font-medium text-ink">
                    Saved Gaming Names ({favoriteUsernames.length})
                  </h2>
                  <button
                    type="button"
                    onClick={clearFavoriteUsernames}
                    className="text-xs text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Clear names
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {favoriteUsernames.map((item) => (
                    <Card
                      key={item.id}
                      padding="sm"
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <Badge>{item.category}</Badge>
                        <p className="mt-2 truncate text-base text-ink">
                          {item.value}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleFavoriteUsername(item)}
                          aria-label={`Remove ${item.value} from favorites`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-accent/40 bg-accent-subtle text-accent cursor-pointer"
                        >
                          <Heart
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                            fill="currentColor"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(
                              `u-${item.id}`,
                              item.value,
                              item.value
                            )
                          }
                          aria-label={`Copy ${item.value}`}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-border bg-canvas px-2.5 text-xs text-ink-secondary hover:text-ink cursor-pointer"
                        >
                          {copiedId === `u-${item.id}` ? (
                            <Check
                              className="h-3.5 w-3.5 text-accent"
                              strokeWidth={1.75}
                            />
                          ) : (
                            <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                          )}
                        </button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ) : null}

            {(activeTab === "all" || activeTab === "symbols") &&
            favoriteSymbols.length > 0 ? (
              <div className="mt-10">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-2xl font-medium text-ink">
                    Saved Symbols & Kaomoji ({favoriteSymbols.length})
                  </h2>
                  <button
                    type="button"
                    onClick={clearFavoriteSymbols}
                    className="text-xs text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Clear symbols
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {favoriteSymbols.map((item) => (
                    <Card
                      key={item.id}
                      padding="sm"
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-xs text-ink-muted">{item.name}</p>
                        <p className="mt-1 truncate text-xl text-ink">
                          {item.symbol}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleFavoriteSymbol(item.id)}
                          aria-label={`Remove ${item.name} from favorites`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-accent/40 bg-accent-subtle text-accent cursor-pointer"
                        >
                          <Heart
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                            fill="currentColor"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopyText(
                              `s-${item.id}`,
                              item.symbol,
                              item.name
                            )
                          }
                          aria-label={`Copy ${item.name}`}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-border bg-canvas px-2.5 text-xs text-ink-secondary hover:text-ink cursor-pointer"
                        >
                          {copiedId === `s-${item.id}` ? (
                            <Check
                              className="h-3.5 w-3.5 text-accent"
                              strokeWidth={1.75}
                            />
                          ) : (
                            <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
                          )}
                        </button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ) : null}

            {(activeTab === "all" || activeTab === "pairings") &&
            favoritePairings.length > 0 ? (
              <div className="mt-10">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-serif text-2xl font-medium text-ink">
                    Saved Font Pairings ({favoritePairings.length})
                  </h2>
                  <button
                    type="button"
                    onClick={clearPairings}
                    className="text-xs text-ink-muted hover:text-ink cursor-pointer"
                  >
                    Clear pairings
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {favoritePairings.map((pairing) => {
                    const hName =
                      getFontBySlug(pairing.headingFontId)?.name ??
                      pairing.headingFontId;
                    const bName =
                      getFontBySlug(pairing.bodyFontId)?.name ??
                      pairing.bodyFontId;
                    return (
                      <Card
                        key={pairing.id}
                        padding="sm"
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-ink">
                            {hName} + {bName}
                          </p>
                          <p className="mt-0.5 font-mono text-xs text-ink-muted tabular-nums">
                            {pairing.headingWeight} / {pairing.bodyWeight} ·{" "}
                            {pairing.headingSize}px / {pairing.bodySize}px
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removePairing(pairing.id)}
                          aria-label={`Remove ${hName} and ${bName} pairing`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-canvas text-ink-muted hover:text-ink cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </>
        )}
      </Container>
    </section>
  );
}
