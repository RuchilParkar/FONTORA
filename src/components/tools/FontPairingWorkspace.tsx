"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Copy,
  Heart,
  RefreshCw,
  Shuffle,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { useLazyFont } from "@/hooks/useLazyFont";
import { useFavoritePairings } from "@/hooks/useToolStorage";
import {
  FONT_CATEGORIES,
  FONT_REGISTRY,
  getClosestAvailableWeight,
  getWeightLabel,
} from "@/lib/fonts/registry";
import {
  buildPairingId,
  CURATED_PAIRING_PRESETS,
  DEFAULT_FONT_PAIRING,
  DEFAULT_PAIRING_BODY,
  DEFAULT_PAIRING_HEADING,
  formatPairingInfo,
  pickRandomFontPairing,
  resolveFontOrFallback,
} from "@/lib/tools/font-pairing";
import type { FontPairingConfig } from "@/types/tools";

export function FontPairingWorkspace() {
  const [config, setConfig] = useState<FontPairingConfig>(DEFAULT_FONT_PAIRING);
  const [headingText, setHeadingText] = useState<string>(
    DEFAULT_PAIRING_HEADING
  );
  const [bodyText, setBodyText] = useState<string>(DEFAULT_PAIRING_BODY);
  const [copied, setCopied] = useState<boolean>(false);
  const [announcement, setAnnouncement] = useState<string>("");

  const { pairings, savePairing, removePairing, clearPairings } =
    useFavoritePairings();

  const headingFont = useMemo(
    () => resolveFontOrFallback(config.headingFontId),
    [config.headingFontId]
  );
  const bodyFont = useMemo(
    () => resolveFontOrFallback(config.bodyFontId),
    [config.bodyFontId]
  );

  const headingLoader = useLazyFont(headingFont, config.headingWeight, true);
  const bodyLoader = useLazyFont(bodyFont, config.bodyWeight, true);

  const effectiveHeadingFamily =
    headingLoader.loadState === "error"
      ? headingFont.fallbackStack
      : `"${headingFont.fontFamily}", ${headingFont.fallbackStack}`;

  const effectiveBodyFamily =
    bodyLoader.loadState === "error"
      ? bodyFont.fallbackStack
      : `"${bodyFont.fontFamily}", ${bodyFont.fallbackStack}`;

  const currentPairingId = buildPairingId({
    ...config,
    headingWeight: headingLoader.resolvedWeight,
    bodyWeight: bodyLoader.resolvedWeight,
  });

  const isSaved = pairings.some((entry) => entry.id === currentPairingId);

  function updateConfig(partial: Partial<FontPairingConfig>) {
    setConfig((prev) => {
      const nextHeadingFont = resolveFontOrFallback(
        partial.headingFontId ?? prev.headingFontId
      );
      const nextBodyFont = resolveFontOrFallback(
        partial.bodyFontId ?? prev.bodyFontId
      );

      const nextHeadingWeight = getClosestAvailableWeight(
        nextHeadingFont,
        partial.headingWeight ?? prev.headingWeight
      );
      const nextBodyWeight = getClosestAvailableWeight(
        nextBodyFont,
        partial.bodyWeight ?? prev.bodyWeight
      );

      const merged: Omit<FontPairingConfig, "id"> = {
        headingFontId: nextHeadingFont.id,
        bodyFontId: nextBodyFont.id,
        headingWeight: nextHeadingWeight,
        bodyWeight: nextBodyWeight,
        headingSize: partial.headingSize ?? prev.headingSize,
        bodySize: partial.bodySize ?? prev.bodySize,
        headingLineHeight: partial.headingLineHeight ?? prev.headingLineHeight,
        bodyLineHeight: partial.bodyLineHeight ?? prev.bodyLineHeight,
        headingLetterSpacing:
          partial.headingLetterSpacing ?? prev.headingLetterSpacing,
        bodyLetterSpacing: partial.bodyLetterSpacing ?? prev.bodyLetterSpacing,
      };

      return {
        id: buildPairingId(merged),
        ...merged,
      };
    });
  }

  function handleRandomPairing() {
    const randomConfig = pickRandomFontPairing(
      config.headingFontId,
      config.bodyFontId
    );
    setConfig(randomConfig);
    setAnnouncement(
      `Paired ${resolveFontOrFallback(randomConfig.headingFontId).name} with ${
        resolveFontOrFallback(randomConfig.bodyFontId).name
      }.`
    );
  }

  function handleToggleSavePairing() {
    if (isSaved) {
      removePairing(currentPairingId);
      setAnnouncement("Removed pairing from saved favorites.");
    } else {
      savePairing({
        ...config,
        id: currentPairingId,
        headingWeight: headingLoader.resolvedWeight,
        bodyWeight: bodyLoader.resolvedWeight,
      });
      setAnnouncement(
        `Saved ${headingFont.name} + ${bodyFont.name} pairing.`
      );
    }
  }

  async function handleCopyPairingInfo() {
    const info = formatPairingInfo(config, headingFont, bodyFont);
    try {
      await navigator.clipboard.writeText(info);
      setCopied(true);
      setAnnouncement("Copied font pairing specification to clipboard.");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setAnnouncement("Clipboard permission unavailable in this browser.");
    }
  }

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium text-accent">
              Typography Utility · {FONT_REGISTRY.length} Library Fonts
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-ink sm:text-5xl leading-[1.08]">
              Font Pairing Tool
            </h1>
            <p className="mt-4 text-base leading-7 text-ink-secondary sm:text-lg sm:leading-8">
              Pair any heading and body typeface from FONTORA&apos;s open-source
              library, calibrate scale and rhythm live, and save favorite
              combinations locally.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="secondary"
              size="md"
              onClick={handleRandomPairing}
            >
              <Shuffle className="h-4 w-4" strokeWidth={1.5} />
              Random Pairing
            </Button>

            <Button
              variant={isSaved ? "accent" : "secondary"}
              size="md"
              onClick={handleToggleSavePairing}
              aria-pressed={isSaved}
            >
              <Heart
                className="h-4 w-4"
                strokeWidth={1.75}
                fill={isSaved ? "currentColor" : "none"}
              />
              {isSaved ? "Pairing Saved" : "Save Pairing"}
            </Button>

            <Button
              variant="primary"
              size="md"
              onClick={handleCopyPairingInfo}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={1.75} />
                  Copied Info
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.5} />
                  Copy Pairing Info
                </>
              )}
            </Button>
          </div>
        </div>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </div>

        {/* Quick Curated Presets */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-medium text-ink-muted">
            Curated pairings:
          </span>
          {CURATED_PAIRING_PRESETS.map((preset) => {
            const active =
              config.headingFontId === preset.config.headingFontId &&
              config.bodyFontId === preset.config.bodyFontId;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => setConfig(preset.config)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  active
                    ? "border-ink bg-ink text-canvas"
                    : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* Main Workspace: Preview + Controls */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Live Specimen Column */}
          <div className="lg:col-span-7 space-y-6">
            <Card padding="lg">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">Live Specimen</Badge>
                  <span className="font-mono text-xs text-ink-muted">
                    {headingFont.name} + {bodyFont.name}
                  </span>
                </div>

                {(headingLoader.loadState === "error" ||
                  bodyLoader.loadState === "error") && (
                  <button
                    type="button"
                    onClick={() => {
                      headingLoader.retry();
                      bodyLoader.retry();
                    }}
                    className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent-hover cursor-pointer"
                  >
                    <RefreshCw className="h-3 w-3" strokeWidth={1.5} />
                    Retry font load
                  </button>
                )}
              </div>

              <div className="mt-6 rounded-xl border border-border bg-canvas p-6 sm:p-8">
                <h2
                  style={{
                    fontFamily: effectiveHeadingFamily,
                    fontWeight: headingLoader.resolvedWeight,
                    fontSize: `${config.headingSize}px`,
                    lineHeight: config.headingLineHeight,
                    letterSpacing: `${config.headingLetterSpacing}em`,
                  }}
                  className="break-words text-ink"
                >
                  {headingText.trim() || DEFAULT_PAIRING_HEADING}
                </h2>

                <p
                  style={{
                    fontFamily: effectiveBodyFamily,
                    fontWeight: bodyLoader.resolvedWeight,
                    fontSize: `${config.bodySize}px`,
                    lineHeight: config.bodyLineHeight,
                    letterSpacing: `${config.bodyLetterSpacing}em`,
                  }}
                  className="mt-5 break-words text-ink-secondary"
                >
                  {bodyText.trim() || DEFAULT_PAIRING_BODY}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-ink-muted">
                  <Link
                    href={`/fonts/${headingFont.id}`}
                    className="inline-flex items-center gap-1 font-medium text-ink-secondary hover:text-ink"
                  >
                    Heading: {headingFont.name} ({headingLoader.resolvedWeight})
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                  <Link
                    href={`/fonts/${bodyFont.id}`}
                    className="inline-flex items-center gap-1 font-medium text-ink-secondary hover:text-ink"
                  >
                    Body: {bodyFont.name} ({bodyLoader.resolvedWeight})
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border pt-5">
                <div>
                  <label
                    htmlFor="pairing-heading-text"
                    className="text-xs font-medium text-ink-secondary"
                  >
                    Heading sample copy
                  </label>
                  <input
                    id="pairing-heading-text"
                    type="text"
                    value={headingText}
                    onChange={(event) => setHeadingText(event.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="pairing-body-text"
                    className="text-xs font-medium text-ink-secondary"
                  >
                    Body paragraph copy
                  </label>
                  <textarea
                    id="pairing-body-text"
                    rows={3}
                    value={bodyText}
                    onChange={(event) => setBodyText(event.target.value)}
                    className="mt-1.5 w-full resize-y rounded-lg border border-border-strong bg-canvas px-3.5 py-2.5 text-sm leading-6 text-ink focus:border-ink focus:outline-none"
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Heading Controls */}
            <Card padding="md">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="text-sm font-medium text-ink">Heading Font</h2>
                <span className="font-mono text-xs text-ink-muted">
                  {headingFont.category}
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="heading-font-select"
                    className="text-xs font-medium text-ink-secondary"
                  >
                    Typeface family
                  </label>
                  <select
                    id="heading-font-select"
                    value={headingFont.id}
                    onChange={(event) =>
                      updateConfig({ headingFontId: event.target.value })
                    }
                    className="mt-1.5 h-10 w-full rounded-lg border border-border-strong bg-canvas px-3 text-sm text-ink focus:border-ink focus:outline-none"
                  >
                    {FONT_CATEGORIES.map((category) => (
                      <optgroup key={category} label={category}>
                        {FONT_REGISTRY.filter(
                          (font) => font.category === category
                        ).map((font) => (
                          <option key={font.id} value={font.id}>
                            {font.name}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-ink-secondary">
                      Weight
                    </span>
                    <span className="font-mono text-ink tabular-nums">
                      {headingLoader.resolvedWeight}{" "}
                      {getWeightLabel(headingLoader.resolvedWeight)}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {headingFont.availableWeights.map((weight) => (
                      <button
                        key={weight}
                        type="button"
                        onClick={() => updateConfig({ headingWeight: weight })}
                        className={`rounded-md border px-2.5 py-1 font-mono text-xs tabular-nums transition-colors duration-150 cursor-pointer ${
                          headingLoader.resolvedWeight === weight
                            ? "border-ink bg-ink text-canvas"
                            : "border-border bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink"
                        }`}
                      >
                        {weight}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label
                        htmlFor="heading-size-range"
                        className="text-ink-secondary"
                      >
                        Size
                      </label>
                      <span className="font-mono text-ink tabular-nums">
                        {config.headingSize}px
                      </span>
                    </div>
                    <input
                      id="heading-size-range"
                      type="range"
                      min={24}
                      max={64}
                      step={1}
                      value={config.headingSize}
                      onChange={(event) =>
                        updateConfig({
                          headingSize: Number(event.target.value),
                        })
                      }
                      className="mt-1.5 w-full accent-accent cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label
                        htmlFor="heading-leading-range"
                        className="text-ink-secondary"
                      >
                        Line
                      </label>
                      <span className="font-mono text-ink tabular-nums">
                        {config.headingLineHeight.toFixed(2)}
                      </span>
                    </div>
                    <input
                      id="heading-leading-range"
                      type="range"
                      min={1}
                      max={1.6}
                      step={0.02}
                      value={config.headingLineHeight}
                      onChange={(event) =>
                        updateConfig({
                          headingLineHeight: Number(event.target.value),
                        })
                      }
                      className="mt-1.5 w-full accent-accent cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label
                        htmlFor="heading-tracking-range"
                        className="text-ink-secondary"
                      >
                        Track
                      </label>
                      <span className="font-mono text-ink tabular-nums">
                        {config.headingLetterSpacing.toFixed(2)}em
                      </span>
                    </div>
                    <input
                      id="heading-tracking-range"
                      type="range"
                      min={-0.05}
                      max={0.12}
                      step={0.01}
                      value={config.headingLetterSpacing}
                      onChange={(event) =>
                        updateConfig({
                          headingLetterSpacing: Number(event.target.value),
                        })
                      }
                      className="mt-1.5 w-full accent-accent cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Body Controls */}
            <Card padding="md">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="text-sm font-medium text-ink">Body Font</h2>
                <span className="font-mono text-xs text-ink-muted">
                  {bodyFont.category}
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="body-font-select"
                    className="text-xs font-medium text-ink-secondary"
                  >
                    Typeface family
                  </label>
                  <select
                    id="body-font-select"
                    value={bodyFont.id}
                    onChange={(event) =>
                      updateConfig({ bodyFontId: event.target.value })
                    }
                    className="mt-1.5 h-10 w-full rounded-lg border border-border-strong bg-canvas px-3 text-sm text-ink focus:border-ink focus:outline-none"
                  >
                    {FONT_CATEGORIES.map((category) => (
                      <optgroup key={category} label={category}>
                        {FONT_REGISTRY.filter(
                          (font) => font.category === category
                        ).map((font) => (
                          <option key={font.id} value={font.id}>
                            {font.name}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-ink-secondary">
                      Weight
                    </span>
                    <span className="font-mono text-ink tabular-nums">
                      {bodyLoader.resolvedWeight}{" "}
                      {getWeightLabel(bodyLoader.resolvedWeight)}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {bodyFont.availableWeights.map((weight) => (
                      <button
                        key={weight}
                        type="button"
                        onClick={() => updateConfig({ bodyWeight: weight })}
                        className={`rounded-md border px-2.5 py-1 font-mono text-xs tabular-nums transition-colors duration-150 cursor-pointer ${
                          bodyLoader.resolvedWeight === weight
                            ? "border-ink bg-ink text-canvas"
                            : "border-border bg-canvas text-ink-secondary hover:border-border-strong hover:text-ink"
                        }`}
                      >
                        {weight}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label
                        htmlFor="body-size-range"
                        className="text-ink-secondary"
                      >
                        Size
                      </label>
                      <span className="font-mono text-ink tabular-nums">
                        {config.bodySize}px
                      </span>
                    </div>
                    <input
                      id="body-size-range"
                      type="range"
                      min={14}
                      max={24}
                      step={1}
                      value={config.bodySize}
                      onChange={(event) =>
                        updateConfig({ bodySize: Number(event.target.value) })
                      }
                      className="mt-1.5 w-full accent-accent cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label
                        htmlFor="body-leading-range"
                        className="text-ink-secondary"
                      >
                        Line
                      </label>
                      <span className="font-mono text-ink tabular-nums">
                        {config.bodyLineHeight.toFixed(2)}
                      </span>
                    </div>
                    <input
                      id="body-leading-range"
                      type="range"
                      min={1.2}
                      max={2.1}
                      step={0.05}
                      value={config.bodyLineHeight}
                      onChange={(event) =>
                        updateConfig({
                          bodyLineHeight: Number(event.target.value),
                        })
                      }
                      className="mt-1.5 w-full accent-accent cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label
                        htmlFor="body-tracking-range"
                        className="text-ink-secondary"
                      >
                        Track
                      </label>
                      <span className="font-mono text-ink tabular-nums">
                        {config.bodyLetterSpacing.toFixed(2)}em
                      </span>
                    </div>
                    <input
                      id="body-tracking-range"
                      type="range"
                      min={-0.03}
                      max={0.08}
                      step={0.01}
                      value={config.bodyLetterSpacing}
                      onChange={(event) =>
                        updateConfig({
                          bodyLetterSpacing: Number(event.target.value),
                        })
                      }
                      className="mt-1.5 w-full accent-accent cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Saved Pairings */}
        <div className="mt-12 border-t border-border pt-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-medium text-ink">
                Saved Pairings ({pairings.length})
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">
                Click any saved pairing to restore its typography settings.
              </p>
            </div>
            {pairings.length > 0 ? (
              <button
                type="button"
                onClick={clearPairings}
                className="text-xs text-ink-muted hover:text-ink cursor-pointer"
              >
                Clear saved pairings
              </button>
            ) : null}
          </div>

          {pairings.length > 0 ? (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pairings.map((saved) => {
                const hFont = resolveFontOrFallback(saved.headingFontId);
                const bFont = resolveFontOrFallback(saved.bodyFontId);
                const active = saved.id === currentPairingId;

                return (
                  <Card
                    key={saved.id}
                    padding="sm"
                    className={`flex items-center justify-between gap-3 ${
                      active ? "border-accent bg-accent-subtle/15" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setConfig(saved)}
                      className="min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <p className="truncate text-sm font-medium text-ink">
                        {hFont.name} + {bFont.name}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-ink-muted tabular-nums">
                        {saved.headingWeight} / {saved.bodyWeight} ·{" "}
                        {saved.headingSize}px / {saved.bodySize}px
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => removePairing(saved.id)}
                      aria-label={`Remove ${hFont.name} and ${bFont.name} pairing`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-canvas text-ink-muted hover:border-border-strong hover:text-ink cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </button>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card padding="md" className="mt-4 max-w-xl">
              <p className="text-sm text-ink-secondary">
                No pairings saved yet. Click <strong>Save Pairing</strong> above
                to bookmark combinations locally in your browser.
              </p>
            </Card>
          )}
        </div>
      </Container>
    </section>
  );
}
