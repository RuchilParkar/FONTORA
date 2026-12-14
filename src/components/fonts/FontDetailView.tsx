"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileText,
  Heart,
  RefreshCw,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { useFavoriteFonts } from "@/hooks/useFavoriteFonts";
import { useLazyFont } from "@/hooks/useLazyFont";
import { getWeightLabel } from "@/lib/fonts/registry";
import type { FontFamilyRecord } from "@/types/fonts";

const UPPERCASE_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE_ALPHABET = "abcdefghijklmnopqrstuvwxyz";
const NUMERALS = "0123456789";
const PUNCTUATION = ".,:;!? — () [] {} “ ” ‘ ’ & @ # % / + * =";
const DEFAULT_DETAIL_PREVIEW =
  "Typography is what language looks like when given quiet room to breathe.";

interface WeightSpecimenRowProps {
  font: FontFamilyRecord;
  weight: number;
  previewText: string;
  isSelected: boolean;
  onSelect: (weight: number) => void;
}

function WeightSpecimenRow({
  font,
  weight,
  previewText,
  isSelected,
  onSelect,
}: WeightSpecimenRowProps) {
  const { containerRef, loadState, retry } = useLazyFont(font, weight);

  const effectiveFamily =
    loadState === "error"
      ? font.fallbackStack
      : `"${font.fontFamily}", ${font.fallbackStack}`;

  return (
    <div
      ref={containerRef}
      className={`rounded-xl border px-5 py-4 transition-colors duration-150 ${
        isSelected
          ? "border-accent bg-accent-subtle/15"
          : "border-border bg-surface hover:border-border-strong"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onSelect(weight)}
          className="inline-flex items-center gap-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
            {weight}
          </span>
          <span className="text-sm font-medium text-ink">
            {getWeightLabel(weight)}
          </span>
          {isSelected ? <Badge variant="accent">Active preview</Badge> : null}
        </button>

        <div className="flex items-center gap-3">
          {loadState === "error" ? (
            <button
              type="button"
              onClick={retry}
              className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent-hover cursor-pointer"
            >
              <RefreshCw className="h-3 w-3" strokeWidth={1.5} />
              Retry load
            </button>
          ) : null}

          <a
            href={font.woff2Files[weight]}
            download={`${font.id}-${weight}.woff2`}
            className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:text-ink"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
            WOFF2
          </a>
        </div>
      </div>

      <p
        style={{
          fontFamily: effectiveFamily,
          fontWeight: weight,
        }}
        className="mt-3 text-2xl leading-snug text-ink break-words"
      >
        {previewText}
      </p>
    </div>
  );
}

interface FontDetailViewProps {
  font: FontFamilyRecord;
}

export function FontDetailView({ font }: FontDetailViewProps) {
  const [selectedWeight, setSelectedWeight] = useState<number>(
    font.defaultWeight
  );
  const [fontSize, setFontSize] = useState<number>(36);
  const [letterSpacing, setLetterSpacing] = useState<number>(0);
  const [lineHeight, setLineHeight] = useState<number>(1.25);
  const [customText, setCustomText] = useState<string>(DEFAULT_DETAIL_PREVIEW);

  const { favoriteIds, toggleFavorite } = useFavoriteFonts();
  const isFavorite = favoriteIds.has(font.id);

  // Eagerly load only the currently selected weight on the detail view.
  const { resolvedWeight, loadState, retry } = useLazyFont(
    font,
    selectedWeight,
    true
  );

  const effectiveFamily =
    loadState === "error"
      ? font.fallbackStack
      : `"${font.fontFamily}", ${font.fallbackStack}`;

  const activePhrase =
    customText.trim().length > 0 ? customText : DEFAULT_DETAIL_PREVIEW;

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="mb-8">
          <Link
            href="/fonts"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Back to Font Explorer
          </Link>
        </div>

        <div className="flex flex-col gap-6 border-b border-border pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="accent">{font.category}</Badge>
              <Badge>{font.licenseCode}</Badge>
              <span className="font-mono text-xs text-ink-muted">
                v{font.version}
              </span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-medium tracking-[-0.02em] text-ink sm:text-5xl leading-[1.08]">
              {font.name}
            </h1>

            <p className="mt-4 text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
              {font.editorialNote}
            </p>

            <p className="mt-3 text-sm text-ink-muted">
              {font.designers.length > 0
                ? `Designed by ${font.designers.join(", ")}`
                : "Open-source typeface"}{" "}
              ·{" "}
              <span className="font-mono tabular-nums">
                {font.availableWeights.length}{" "}
                {font.availableWeights.length === 1 ? "weight" : "weights"}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant={isFavorite ? "accent" : "secondary"}
              size="md"
              onClick={() => toggleFavorite(font.id)}
              aria-pressed={isFavorite}
            >
              <Heart
                className="h-4 w-4"
                strokeWidth={1.75}
                fill={isFavorite ? "currentColor" : "none"}
              />
              {isFavorite ? "Saved in Favorites" : "Save to Favorites"}
            </Button>

            <a
              href={font.primaryTtfFile}
              download={`${font.id}-${font.primaryTtfWeight}.ttf`}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-ink px-4 text-sm font-medium text-canvas transition-colors duration-150 hover:bg-[#2b2926] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Download className="h-4 w-4" strokeWidth={1.5} />
              Download TTF ({font.primaryTtfWeight})
            </a>
          </div>
        </div>

        {/* Large Typography Specimen & Interactive Controls */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <Card padding="lg">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <span className="font-mono text-xs text-ink-muted">
                  Large Specimen · {resolvedWeight}{" "}
                  {getWeightLabel(resolvedWeight)}
                </span>
                {loadState === "error" ? (
                  <button
                    type="button"
                    onClick={retry}
                    className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent-hover cursor-pointer"
                  >
                    <RefreshCw className="h-3 w-3" strokeWidth={1.5} />
                    Font load failed · Retry
                  </button>
                ) : (
                  <span className="font-mono text-xs text-ink-muted">
                    {loadState === "loaded" ? "Webfont ready" : "Loading…"}
                  </span>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
                <p
                  style={{
                    fontFamily: effectiveFamily,
                    fontWeight: resolvedWeight,
                  }}
                  className="text-6xl leading-none text-ink sm:text-7xl lg:text-8xl"
                >
                  Aa Bb Gg
                </p>
                <p
                  style={{
                    fontFamily: effectiveFamily,
                    fontWeight: resolvedWeight,
                  }}
                  className="text-4xl leading-none text-ink-secondary sm:text-5xl"
                >
                  0123456789
                </p>
              </div>

              <div className="mt-8 border-t border-border pt-6">
                <label
                  htmlFor="detail-custom-preview"
                  className="text-xs font-medium text-ink-secondary"
                >
                  Custom specimen text
                </label>
                <textarea
                  id="detail-custom-preview"
                  rows={2}
                  value={customText}
                  onChange={(event) => setCustomText(event.target.value)}
                  className="mt-2 w-full resize-y rounded-lg border border-border-strong bg-canvas px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
                />

                <div className="mt-5 rounded-lg border border-border bg-canvas p-5 sm:p-6">
                  <p
                    style={{
                      fontFamily: effectiveFamily,
                      fontWeight: resolvedWeight,
                      fontSize: `${fontSize}px`,
                      letterSpacing: `${letterSpacing}em`,
                      lineHeight,
                    }}
                    className="break-words text-ink"
                  >
                    {activePhrase}
                  </p>
                </div>
              </div>
            </Card>

            {/* Character Set: Uppercase, Lowercase, Numbers & Punctuation */}
            <Card padding="lg">
              <h2 className="font-serif text-2xl font-medium text-ink">
                Character Set
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">
                Rendered in {font.name} ({resolvedWeight}{" "}
                {getWeightLabel(resolvedWeight)}).
              </p>

              <div
                style={{
                  fontFamily: effectiveFamily,
                  fontWeight: resolvedWeight,
                }}
                className="mt-6 space-y-5"
              >
                <div className="border-t border-border pt-4">
                  <p className="mb-2 font-sans text-xs font-medium text-ink-muted">
                    Uppercase Alphabet
                  </p>
                  <p className="break-words text-xl tracking-wide text-ink sm:text-2xl">
                    {UPPERCASE_ALPHABET}
                  </p>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="mb-2 font-sans text-xs font-medium text-ink-muted">
                    Lowercase Alphabet
                  </p>
                  <p className="break-words text-xl tracking-wide text-ink sm:text-2xl">
                    {LOWERCASE_ALPHABET}
                  </p>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="mb-2 font-sans text-xs font-medium text-ink-muted">
                    Numerals & Punctuation
                  </p>
                  <p className="break-words text-xl text-ink sm:text-2xl">
                    {NUMERALS}
                  </p>
                  <p className="mt-2 break-words text-xl text-ink-secondary sm:text-2xl">
                    {PUNCTUATION}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column: Controls, Downloads & License */}
          <div className="lg:col-span-4 space-y-6">
            <Card padding="md">
              <h2 className="text-sm font-medium text-ink">
                Specimen Controls
              </h2>

              <div className="mt-5 space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-ink-secondary">
                      Weight
                    </span>
                    <span className="font-mono text-ink tabular-nums">
                      {resolvedWeight} {getWeightLabel(resolvedWeight)}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {font.availableWeights.map((weight) => (
                      <button
                        key={weight}
                        type="button"
                        onClick={() => setSelectedWeight(weight)}
                        className={`rounded-md border px-2.5 py-1 font-mono text-xs tabular-nums transition-colors duration-150 cursor-pointer ${
                          resolvedWeight === weight
                            ? "border-ink bg-ink text-canvas"
                            : "border-border bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink"
                        }`}
                      >
                        {weight}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="detail-size-range"
                      className="font-medium text-ink-secondary"
                    >
                      Font size
                    </label>
                    <span className="font-mono text-ink tabular-nums">
                      {fontSize}px
                    </span>
                  </div>
                  <input
                    id="detail-size-range"
                    type="range"
                    min={18}
                    max={64}
                    step={1}
                    value={fontSize}
                    onChange={(event) => setFontSize(Number(event.target.value))}
                    className="mt-2 w-full accent-accent cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="detail-tracking-range"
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
                    id="detail-tracking-range"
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
                      htmlFor="detail-leading-range"
                      className="font-medium text-ink-secondary"
                    >
                      Line height
                    </label>
                    <span className="font-mono text-ink tabular-nums">
                      {lineHeight.toFixed(2)}
                    </span>
                  </div>
                  <input
                    id="detail-leading-range"
                    type="range"
                    min={1}
                    max={2}
                    step={0.05}
                    value={lineHeight}
                    onChange={(event) =>
                      setLineHeight(Number(event.target.value))
                    }
                    className="mt-2 w-full accent-accent cursor-pointer"
                  />
                </div>
              </div>
            </Card>

            <Card padding="md">
              <h2 className="text-sm font-medium text-ink">
                Download Font Files
              </h2>
              <p className="mt-1.5 text-xs leading-5 text-ink-secondary">
                Permitted open-source files bundled locally under{" "}
                {font.licenseCode}.
              </p>

              <div className="mt-4 space-y-2">
                <a
                  href={font.primaryTtfFile}
                  download={`${font.id}-${font.primaryTtfWeight}.ttf`}
                  className="flex items-center justify-between rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-xs font-medium text-ink transition-colors duration-150 hover:border-border-strong"
                >
                  <span>
                    TrueType Original ({font.primaryTtfWeight}{" "}
                    {getWeightLabel(font.primaryTtfWeight)})
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-accent">
                    .TTF
                    <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </span>
                </a>

                <div className="pt-2">
                  <p className="mb-2 text-xs text-ink-muted">
                    Web Font Weights (.WOFF2)
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {font.availableWeights.map((weight) => (
                      <a
                        key={weight}
                        href={font.woff2Files[weight]}
                        download={`${font.id}-${weight}.woff2`}
                        className="flex items-center justify-between rounded-lg border border-border bg-canvas px-3 py-2 text-xs text-ink-secondary transition-colors duration-150 hover:border-border-strong hover:text-ink"
                      >
                        <span className="font-mono tabular-nums">{weight}</span>
                        <Download className="h-3 w-3" strokeWidth={1.5} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2 border-t border-border pt-4 text-xs">
                <a
                  href={font.googleFontsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-ink-secondary transition-colors duration-150 hover:text-ink"
                >
                  <span>Google Fonts Family Page</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
                <a
                  href={font.fontsourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-ink-secondary transition-colors duration-150 hover:text-ink"
                >
                  <span>Fontsource Package Info</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              </div>
            </Card>

            <Card padding="md">
              <h2 className="text-sm font-medium text-ink">
                Licence & Attribution
              </h2>
              <p className="mt-2 text-xs font-medium text-accent">
                {font.licenseName}
              </p>
              <p className="mt-2 text-xs leading-5 text-ink-secondary">
                {font.attribution}
              </p>
              <a
                href={font.licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-ink transition-colors duration-150 hover:text-accent"
              >
                <FileText className="h-3.5 w-3.5" strokeWidth={1.5} />
                Read full OFL-1.1 license text
              </a>
            </Card>
          </div>
        </div>

        {/* Available Weights Cascade */}
        <div className="mt-12 border-t border-border pt-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-medium text-ink sm:text-3xl">
              Available Weights
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-secondary">
              Each weight loads lazily as you scroll. Click any weight row to
              inspect it in the primary specimen controls above.
            </p>
          </div>

          <div className="mt-6 space-y-3">
            {font.availableWeights.map((weight) => (
              <WeightSpecimenRow
                key={weight}
                font={font}
                weight={weight}
                previewText={activePhrase}
                isSelected={resolvedWeight === weight}
                onSelect={setSelectedWeight}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
